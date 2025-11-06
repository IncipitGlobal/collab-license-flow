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

interface MinorViolationEmailProps {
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

export const MinorViolationEmail = ({
  agreementTitle,
  violationDescription,
  detectedAt,
  remediationDeadline,
  actualValue,
  expectedValue,
  recipientName,
  agreementId,
  dashboardUrl,
}: MinorViolationEmailProps) => (
  <Html>
    <Head />
    <Preview>⚡ Minor SLA Condition Alert - Please Review</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={minorHeading}>⚡ SLA CONDITION ALERT</Heading>
        
        <Section style={minorAlert}>
          <Text style={alertText}>
            <strong>MINOR ISSUE DETECTED</strong>
          </Text>
        </Section>

        <Text style={greeting}>Dear {recipientName},</Text>

        <Text style={paragraph}>
          A <strong style={{ color: '#2563eb' }}>MINOR</strong> condition alert has been detected in your Smart Licensing Agreement:
        </Text>

        <Section style={detailsBox}>
          <Text style={detailLabel}>Agreement:</Text>
          <Text style={detailValue}>{agreementTitle}</Text>
          
          <Text style={detailLabel}>Issue:</Text>
          <Text style={detailValue}>{violationDescription}</Text>
          
          {actualValue !== undefined && expectedValue !== undefined && (
            <>
              <Text style={detailLabel}>Performance:</Text>
              <Text style={detailValue}>
                Actual: {actualValue} | Expected: {expectedValue}
              </Text>
            </>
          )}
          
          <Text style={detailLabel}>Detected:</Text>
          <Text style={detailValue}>{new Date(detectedAt).toLocaleString()}</Text>
          
          <Text style={detailLabel}>Recommended Resolution By:</Text>
          <Text style={detailValue}>
            {new Date(remediationDeadline).toLocaleString()}
          </Text>
        </Section>

        <Text style={infoText}>
          ℹ️ This is a minor issue that should be addressed to maintain optimal agreement performance, but does not currently threaten the agreement.
        </Text>

        <Section style={actionSection}>
          <Link
            href={`${dashboardUrl}/sla/monitoring/${agreementId}`}
            style={minorButton}
          >
            View Details →
          </Link>
        </Section>

        <Hr style={hr} />

        <Text style={footerText}>
          Suggested actions:
        </Text>
        <Text style={bulletPoint}>• Review the condition details at your convenience</Text>
        <Text style={bulletPoint}>• Consider implementing preventive measures</Text>
        <Text style={bulletPoint}>• Monitor for any escalation</Text>
        <Text style={bulletPoint}>• Update your internal processes if needed</Text>

        <Hr style={hr} />

        <Text style={footer}>
          This is an automated notification from your Smart Licensing Agreement monitoring system.
          This alert is for informational purposes to help you maintain agreement compliance.
        </Text>
      </Container>
    </Body>
  </Html>
);

export default MinorViolationEmail;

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

const minorHeading = {
  fontSize: '28px',
  fontWeight: 'bold',
  textAlign: 'center' as const,
  margin: '30px 0',
  color: '#2563eb',
};

const minorAlert = {
  backgroundColor: '#dbeafe',
  border: '2px solid #2563eb',
  borderRadius: '8px',
  padding: '16px',
  margin: '20px 40px',
  textAlign: 'center' as const,
};

const alertText = {
  color: '#1e40af',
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
  backgroundColor: '#eff6ff',
  border: '1px solid #bfdbfe',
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

const infoText = {
  fontSize: '16px',
  lineHeight: '24px',
  margin: '24px 40px',
  padding: '16px',
  backgroundColor: '#f0fdf4',
  border: '1px solid #86efac',
  borderRadius: '6px',
  color: '#15803d',
};

const actionSection = {
  textAlign: 'center' as const,
  margin: '32px 40px',
};

const minorButton = {
  backgroundColor: '#2563eb',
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
