import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Text,
  Hr,
} from 'npm:@react-email/components@0.0.22';
import * as React from 'npm:react@18.3.1';

interface CriticalViolationEmailProps {
  agreementTitle: string;
  violationDescription: string;
  detectedAt: string;
  remediationDeadline: string;
  actualValue?: number;
  expectedValue?: number;
  recipientName: string;
  agreementId: string;
  dashboardUrl: string;
}

export const CriticalViolationEmail = ({
  agreementTitle,
  violationDescription,
  detectedAt,
  remediationDeadline,
  actualValue,
  expectedValue,
  recipientName,
  agreementId,
  dashboardUrl,
}: CriticalViolationEmailProps) => (
  <Html>
    <Head />
    <Preview>🚨 CRITICAL SLA Violation Detected - Immediate Action Required</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={criticalHeading}>🚨 CRITICAL SLA VIOLATION</Heading>
        
        <Section style={criticalAlert}>
          <Text style={alertText}>
            <strong>IMMEDIATE ACTION REQUIRED</strong>
          </Text>
        </Section>

        <Text style={greeting}>Dear {recipientName},</Text>

        <Text style={paragraph}>
          A <strong style={{ color: '#dc2626' }}>CRITICAL</strong> violation has been detected in your Smart Licensing Agreement:
        </Text>

        <Section style={detailsBox}>
          <Text style={detailLabel}>Agreement:</Text>
          <Text style={detailValue}>{agreementTitle}</Text>
          
          <Text style={detailLabel}>Violation:</Text>
          <Text style={detailValue}>{violationDescription}</Text>
          
          {actualValue !== undefined && expectedValue !== undefined && (
            <>
              <Text style={detailLabel}>Performance:</Text>
              <Text style={detailValue}>
                Actual: {actualValue} | Required: {expectedValue}
              </Text>
            </>
          )}
          
          <Text style={detailLabel}>Detected:</Text>
          <Text style={detailValue}>{new Date(detectedAt).toLocaleString()}</Text>
          
          <Text style={detailLabel}>Remediation Deadline:</Text>
          <Text style={{ ...detailValue, color: '#dc2626', fontWeight: 'bold' }}>
            {new Date(remediationDeadline).toLocaleString()}
          </Text>
        </Section>

        <Text style={urgentText}>
          ⚠️ This is a critical violation that may result in agreement termination if not resolved immediately.
        </Text>

        <Section style={actionSection}>
          <Link
            href={`${dashboardUrl}/sla/monitoring/${agreementId}`}
            style={criticalButton}
          >
            View Violation Details →
          </Link>
        </Section>

        <Hr style={hr} />

        <Text style={footerText}>
          Required actions:
        </Text>
        <Text style={bulletPoint}>• Review the violation details immediately</Text>
        <Text style={bulletPoint}>• Initiate remediation procedures</Text>
        <Text style={bulletPoint}>• Contact the other party to coordinate resolution</Text>
        <Text style={bulletPoint}>• Document all remediation efforts</Text>

        <Hr style={hr} />

        <Text style={footer}>
          This is an automated notification from your Smart Licensing Agreement monitoring system.
          Do not reply to this email.
        </Text>
      </Container>
    </Body>
  </Html>
);

export default CriticalViolationEmail;

const main = {
  backgroundColor: '#f6f6f6',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
};

const criticalHeading = {
  fontSize: '28px',
  fontWeight: 'bold',
  textAlign: 'center' as const,
  margin: '30px 0',
  color: '#dc2626',
};

const criticalAlert = {
  backgroundColor: '#fee2e2',
  border: '2px solid #dc2626',
  borderRadius: '8px',
  padding: '16px',
  margin: '20px 40px',
  textAlign: 'center' as const,
};

const alertText = {
  color: '#991b1b',
  fontSize: '16px',
  margin: '0',
};

const greeting = {
  fontSize: '16px',
  lineHeight: '24px',
  margin: '16px 40px',
};

const paragraph = {
  fontSize: '16px',
  lineHeight: '26px',
  margin: '16px 40px',
};

const detailsBox = {
  backgroundColor: '#fef2f2',
  border: '1px solid #fecaca',
  borderRadius: '8px',
  padding: '24px',
  margin: '24px 40px',
};

const detailLabel = {
  fontSize: '12px',
  color: '#6b7280',
  margin: '8px 0 4px 0',
  textTransform: 'uppercase' as const,
  fontWeight: '600',
};

const detailValue = {
  fontSize: '16px',
  color: '#111827',
  margin: '0 0 16px 0',
};

const urgentText = {
  fontSize: '16px',
  lineHeight: '24px',
  margin: '24px 40px',
  padding: '16px',
  backgroundColor: '#fef3c7',
  border: '1px solid #fde047',
  borderRadius: '6px',
  color: '#92400e',
};

const actionSection = {
  textAlign: 'center' as const,
  margin: '32px 40px',
};

const criticalButton = {
  backgroundColor: '#dc2626',
  borderRadius: '6px',
  color: '#ffffff',
  fontSize: '16px',
  fontWeight: 'bold',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'inline-block',
  padding: '14px 28px',
};

const hr = {
  borderColor: '#e5e7eb',
  margin: '32px 40px',
};

const footerText = {
  fontSize: '14px',
  lineHeight: '20px',
  margin: '16px 40px 8px 40px',
  fontWeight: '600',
};

const bulletPoint = {
  fontSize: '14px',
  lineHeight: '20px',
  margin: '4px 40px 4px 60px',
};

const footer = {
  color: '#6b7280',
  fontSize: '12px',
  lineHeight: '16px',
  margin: '32px 40px',
  textAlign: 'center' as const,
};
