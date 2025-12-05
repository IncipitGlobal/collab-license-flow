import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ReportRequest {
  reportData: {
    summary: {
      totalViolations: number;
      resolvedViolations: number;
      pendingViolations: number;
      complianceRate: number;
      avgResolutionTime: number;
    };
    violations: Array<{
      id: string;
      severity: string;
      description: string;
      detected_at: string;
      is_resolved: boolean;
    }>;
    resolutions: Array<{
      id: string;
      resolution_type: string;
      status: string;
      submitted_at: string;
    }>;
    escalations: Array<{
      id: string;
      escalation_level: number;
      escalated_to: string;
      escalated_at: string;
    }>;
  };
  dateRange: {
    start: string;
    end: string;
  };
  reportType: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("No authorization header");
    }

    const { data: { user }, error: userError } = await supabaseClient.auth.getUser(
      authHeader.replace("Bearer ", "")
    );

    if (userError || !user) {
      throw new Error("Unauthorized");
    }

    const { reportData, dateRange, reportType }: ReportRequest = await req.json();

    console.log(`Generating ${reportType} report for user ${user.id}`);

    // Generate HTML report that can be printed as PDF
    const startDate = new Date(dateRange.start).toLocaleDateString();
    const endDate = new Date(dateRange.end).toLocaleDateString();

    const htmlReport = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>SLA Compliance Report</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; padding: 40px; }
    .header { text-align: center; margin-bottom: 40px; padding-bottom: 20px; border-bottom: 2px solid #667eea; }
    .header h1 { color: #667eea; font-size: 28px; margin-bottom: 10px; }
    .header p { color: #666; font-size: 14px; }
    .summary-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 15px; margin-bottom: 40px; }
    .summary-card { background: #f9fafb; padding: 20px; border-radius: 8px; text-align: center; border: 1px solid #e5e7eb; }
    .summary-card .value { font-size: 32px; font-weight: 700; color: #667eea; }
    .summary-card .label { font-size: 12px; color: #666; text-transform: uppercase; margin-top: 5px; }
    .section { margin-bottom: 30px; }
    .section h2 { font-size: 18px; color: #333; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #e5e7eb; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e5e7eb; }
    th { background: #f9fafb; font-weight: 600; color: #333; }
    .badge { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600; text-transform: uppercase; }
    .badge-critical { background: #fee2e2; color: #dc2626; }
    .badge-material { background: #fef3c7; color: #d97706; }
    .badge-minor { background: #dbeafe; color: #2563eb; }
    .badge-resolved { background: #d1fae5; color: #059669; }
    .badge-pending { background: #fef3c7; color: #d97706; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; font-size: 12px; color: #666; }
    @media print { body { padding: 20px; } .summary-grid { grid-template-columns: repeat(5, 1fr); } }
  </style>
</head>
<body>
  <div class="header">
    <h1>SLA Compliance Report</h1>
    <p>Report Period: ${startDate} - ${endDate}</p>
    <p>Generated: ${new Date().toLocaleString()}</p>
  </div>

  <div class="summary-grid">
    <div class="summary-card">
      <div class="value">${reportData.summary.totalViolations}</div>
      <div class="label">Total Violations</div>
    </div>
    <div class="summary-card">
      <div class="value" style="color: #059669;">${reportData.summary.resolvedViolations}</div>
      <div class="label">Resolved</div>
    </div>
    <div class="summary-card">
      <div class="value" style="color: #d97706;">${reportData.summary.pendingViolations}</div>
      <div class="label">Pending</div>
    </div>
    <div class="summary-card">
      <div class="value">${reportData.summary.complianceRate}%</div>
      <div class="label">Compliance Rate</div>
    </div>
    <div class="summary-card">
      <div class="value">${reportData.summary.avgResolutionTime}h</div>
      <div class="label">Avg Resolution</div>
    </div>
  </div>

  ${reportType === 'full' || reportType === 'violations' ? `
  <div class="section">
    <h2>Violations (${reportData.violations.length})</h2>
    ${reportData.violations.length > 0 ? `
    <table>
      <thead>
        <tr>
          <th>Severity</th>
          <th>Description</th>
          <th>Detected</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${reportData.violations.map(v => `
        <tr>
          <td><span class="badge badge-${v.severity}">${v.severity}</span></td>
          <td>${v.description}</td>
          <td>${new Date(v.detected_at).toLocaleDateString()}</td>
          <td><span class="badge ${v.is_resolved ? 'badge-resolved' : 'badge-pending'}">${v.is_resolved ? 'Resolved' : 'Pending'}</span></td>
        </tr>
        `).join('')}
      </tbody>
    </table>
    ` : '<p style="color: #666; text-align: center; padding: 20px;">No violations in selected period</p>'}
  </div>
  ` : ''}

  ${reportType === 'full' || reportType === 'resolutions' ? `
  <div class="section">
    <h2>Resolutions (${reportData.resolutions.length})</h2>
    ${reportData.resolutions.length > 0 ? `
    <table>
      <thead>
        <tr>
          <th>Type</th>
          <th>Status</th>
          <th>Submitted</th>
        </tr>
      </thead>
      <tbody>
        ${reportData.resolutions.map(r => `
        <tr>
          <td>${r.resolution_type}</td>
          <td><span class="badge ${r.status === 'approved' ? 'badge-resolved' : 'badge-pending'}">${r.status}</span></td>
          <td>${new Date(r.submitted_at).toLocaleDateString()}</td>
        </tr>
        `).join('')}
      </tbody>
    </table>
    ` : '<p style="color: #666; text-align: center; padding: 20px;">No resolutions in selected period</p>'}
  </div>
  ` : ''}

  ${reportType === 'full' || reportType === 'escalations' ? `
  <div class="section">
    <h2>Escalations (${reportData.escalations.length})</h2>
    ${reportData.escalations.length > 0 ? `
    <table>
      <thead>
        <tr>
          <th>Level</th>
          <th>Escalated To</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        ${reportData.escalations.map(e => `
        <tr>
          <td>Level ${e.escalation_level}</td>
          <td>${e.escalated_to}</td>
          <td>${new Date(e.escalated_at).toLocaleDateString()}</td>
        </tr>
        `).join('')}
      </tbody>
    </table>
    ` : '<p style="color: #666; text-align: center; padding: 20px;">No escalations in selected period</p>'}
  </div>
  ` : ''}

  <div class="footer">
    <p>This report was automatically generated by the SLA Management Platform.</p>
    <p>Report ID: ${crypto.randomUUID()}</p>
  </div>
</body>
</html>
    `;

    // Return HTML that can be opened in new tab and printed as PDF
    return new Response(htmlReport, {
      status: 200,
      headers: {
        "Content-Type": "text/html",
        "Content-Disposition": `attachment; filename="sla-compliance-report-${new Date().toISOString().split('T')[0]}.html"`,
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error generating report:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
