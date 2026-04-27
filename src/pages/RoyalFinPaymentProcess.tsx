
import React, { useState } from 'react';
import MainLayout from '@/components/MainLayout';
import { useNavigate } from 'react-router-dom';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowLeft,
  DollarSign,
  Calculator,
  Download,
  ArrowRight,
  Check,
  X,
  FileText,
  Send,
  CheckCircle,
  CircleDashed
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const RoyalFinPaymentProcess = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('wire');

  // Mock data for the payment being processed
  const paymentData = {
    id: 'PAY-005',
    agreement: 'Sports Apparel Licensing',
    agreementId: 'RA-001',
    recipient: 'Sports Brand Inc.',
    amount: '$42,780.00',
    period: 'Q1 2025',
    dueDate: 'April 15, 2025',
    calculation: {
      grossRevenue: '$547,250.00',
      rate: '8%',
      deductions: '$13,050.00',
      total: '$42,780.00'
    }
  };
  
  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    } else {
      // Final step - payment complete
      toast({
        title: "Payment Processed",
        description: "Payment has been successfully processed and recorded."
      });
      navigate('/royalfin/payments');
    }
  };
  
  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo(0, 0);
    }
  };

  const renderStepIndicator = () => {
    return (
      <div className="mb-8">
        <div className="flex justify-between items-center">
          {[1, 2, 3, 4].map((s) => (
            <React.Fragment key={s}>
              <div 
                className={`flex flex-col items-center ${s <= step ? 'text-brand-purple' : 'text-muted-foreground'}`}
              >
                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                  s < step 
                    ? 'bg-brand-purple text-white' 
                    : s === step 
                    ? 'bg-brand-dark-purple text-white border-2 border-brand-dark-purple' 
                    : 'bg-muted/40 border-2 border-border text-muted-foreground'
                }`}>
                  {s < step ? <Check size={18} /> : s}
                </div>
                <span className="mt-2 text-xs font-medium">
                  {s === 1 && "Payment Details"}
                  {s === 2 && "Review & Verify"}
                  {s === 3 && "Process Payment"}
                  {s === 4 && "Confirmation"}
                </span>
              </div>
              {s < 4 && (
                <div className={`h-1 flex-1 mx-2 ${s < step ? 'bg-brand-purple' : 'bg-muted'}`}></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <Button 
            variant="ghost" 
            size="sm" 
            className="mr-4"
            onClick={() => navigate('/royalfin/payments')}
          >
            <ArrowLeft size={18} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Process Royalty Payment</h1>
            <p className="text-foreground">Review, verify, and process payment for {paymentData.agreement}</p>
          </div>
        </div>
        
        <Button 
          variant="outline"
          onClick={() => navigate(`/royalfin/details/agreement/${paymentData.agreementId}`)}
        >
          View Agreement
        </Button>
      </div>

      {renderStepIndicator()}
      
      {step === 1 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Payment Details</CardTitle>
            <CardDescription>
              Verify payment information and recipient details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-brand-purple mb-1">Payment Information</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-foreground">Payment ID:</div>
                    <div className="font-medium">{paymentData.id}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-foreground">Period:</div>
                    <div className="font-medium">{paymentData.period}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-foreground">Due Date:</div>
                    <div className="font-medium">{paymentData.dueDate}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-foreground">Amount:</div>
                    <div className="font-medium text-lg text-brand-purple">{paymentData.amount}</div>
                  </div>
                </div>
                
                <Separator />
                
                <div>
                  <h3 className="font-medium text-brand-purple mb-1">Recipient Details</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-foreground">Recipient:</div>
                    <div className="font-medium">{paymentData.recipient}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-foreground">Agreement:</div>
                    <div className="font-medium">{paymentData.agreement}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-foreground">Account Type:</div>
                    <div className="font-medium">Business</div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-medium text-brand-purple mb-1">Payment Method</h3>
                <FormItem>
                  <FormLabel>Select Payment Method</FormLabel>
                  <Select 
                    value={paymentMethod}
                    onValueChange={setPaymentMethod}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="wire">Wire Transfer</SelectItem>
                      <SelectItem value="ach">ACH</SelectItem>
                      <SelectItem value="check">Check</SelectItem>
                      <SelectItem value="internal">Internal Transfer</SelectItem>
                    </SelectContent>
                  </Select>
                </FormItem>
                
                {paymentMethod === 'wire' && (
                  <div className="space-y-3 p-3 bg-muted/40 rounded-md">
                    <FormItem>
                      <FormLabel>Bank Name</FormLabel>
                      <FormControl>
                        <Input value="First National Bank" />
                      </FormControl>
                    </FormItem>
                    <div className="grid grid-cols-2 gap-3">
                      <FormItem>
                        <FormLabel>Account Number</FormLabel>
                        <FormControl>
                          <Input value="****3456" />
                        </FormControl>
                      </FormItem>
                      <FormItem>
                        <FormLabel>Routing Number</FormLabel>
                        <FormControl>
                          <Input value="*****0123" />
                        </FormControl>
                      </FormItem>
                    </div>
                  </div>
                )}
                
                {paymentMethod === 'ach' && (
                  <div className="space-y-3 p-3 bg-muted/40 rounded-md">
                    <FormItem>
                      <FormLabel>Bank Name</FormLabel>
                      <FormControl>
                        <Input value="First National Bank" />
                      </FormControl>
                    </FormItem>
                    <div className="grid grid-cols-2 gap-3">
                      <FormItem>
                        <FormLabel>Account Number</FormLabel>
                        <FormControl>
                          <Input value="****3456" />
                        </FormControl>
                      </FormItem>
                      <FormItem>
                        <FormLabel>Routing Number</FormLabel>
                        <FormControl>
                          <Input value="*****0123" />
                        </FormControl>
                      </FormItem>
                    </div>
                  </div>
                )}
                
                {paymentMethod === 'check' && (
                  <div className="space-y-3 p-3 bg-muted/40 rounded-md">
                    <FormItem>
                      <FormLabel>Mailing Address</FormLabel>
                      <FormControl>
                        <Input value="Sports Brand Inc." />
                      </FormControl>
                    </FormItem>
                    <FormItem>
                      <FormControl>
                        <Input value="123 Business Blvd." />
                      </FormControl>
                    </FormItem>
                    <div className="grid grid-cols-3 gap-3">
                      <FormItem>
                        <FormControl>
                          <Input value="New York" />
                        </FormControl>
                      </FormItem>
                      <FormItem>
                        <FormControl>
                          <Input value="NY" />
                        </FormControl>
                      </FormItem>
                      <FormItem>
                        <FormControl>
                          <Input value="10001" />
                        </FormControl>
                      </FormItem>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-medium text-brand-purple">Payment Notes</h3>
              <FormItem>
                <FormControl>
                  <Textarea 
                    placeholder="Enter any notes regarding this payment"
                    rows={3}
                  />
                </FormControl>
                <FormDescription>
                  These notes will be included in the payment records and notifications
                </FormDescription>
              </FormItem>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button 
              className="bg-brand-purple hover:bg-brand-dark-purple"
              onClick={handleNext}
            >
              Review Calculation
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </CardFooter>
        </Card>
      )}
      
      {step === 2 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Review Calculation</CardTitle>
            <CardDescription>
              Verify the payment calculation before processing
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Card className="bg-muted/40 border-t-4 border-brand-purple">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg">Payment Calculation Summary</CardTitle>
                  <Button variant="outline" size="sm">
                    <Calculator className="mr-2 h-4 w-4" />
                    View Formula
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Gross Revenue</TableCell>
                      <TableCell className="text-right">{paymentData.calculation.grossRevenue}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Royalty Rate</TableCell>
                      <TableCell className="text-right">{paymentData.calculation.rate}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Deductions</TableCell>
                      <TableCell className="text-right text-destructive">-{paymentData.calculation.deductions}</TableCell>
                    </TableRow>
                    <TableRow className="border-t-2">
                      <TableCell className="font-bold text-lg">Total Payment Amount</TableCell>
                      <TableCell className="text-right font-bold text-lg text-brand-purple">{paymentData.calculation.total}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter className="bg-muted/40 justify-end">
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Download Statement
                </Button>
              </CardFooter>
            </Card>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-medium text-brand-purple">Transaction Details</h3>
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-foreground">Transaction Type:</div>
                    <div className="font-medium">Royalty Payment</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-foreground">Payment Method:</div>
                    <div className="font-medium capitalize">{paymentMethod}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-foreground">Processing Date:</div>
                    <div className="font-medium">May 20, 2025</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-foreground">Currency:</div>
                    <div className="font-medium">USD</div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-medium text-brand-purple">Verification</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Check className="h-5 w-5 text-success mr-2" />
                    <span>Calculation verified against agreement terms</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="h-5 w-5 text-success mr-2" />
                    <span>Payment amount matches statement</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="h-5 w-5 text-success mr-2" />
                    <span>Recipient information verified</span>
                  </div>
                  <div className="flex items-center">
                    <X className="h-5 w-5 text-warning mr-2" />
                    <span className="text-warning">Approval signature required</span>
                  </div>
                </div>
              </div>
            </div>
            
            <FormItem>
              <div className="flex items-start space-x-2">
                <input 
                  type="checkbox" 
                  id="approve" 
                  className="mt-1 rounded text-brand-purple" 
                />
                <label htmlFor="approve" className="text-sm">
                  I verify that I have reviewed the payment details and calculation, and confirm that the payment amount of {paymentData.amount} is correct and authorized for processing.
                </label>
              </div>
            </FormItem>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button 
              variant="outline" 
              onClick={handlePrevious}
            >
              Back to Details
            </Button>
            <Button 
              className="bg-brand-purple hover:bg-brand-dark-purple"
              onClick={handleNext}
            >
              Process Payment
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </CardFooter>
        </Card>
      )}
      
      {step === 3 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Process Payment</CardTitle>
            <CardDescription>
              Complete payment processing and documentation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted/40 border p-4 rounded-md">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center">
                  <CircleDashed className="text-warning animate-spin mr-2 h-5 w-5" />
                  <span className="font-medium">Payment Processing</span>
                </div>
                <span className="text-warning text-sm">In Progress</span>
              </div>
              
              <ul className="space-y-3">
                <li className="flex items-center text-success">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span>Payment request submitted</span>
                </li>
                <li className="flex items-center text-success">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span>Payment authorization verified</span>
                </li>
                <li className="flex items-center">
                  <CircleDashed className="text-warning animate-spin h-5 w-5 mr-2" />
                  <span>Processing payment via {paymentMethod === 'wire' ? 'Wire Transfer' : paymentMethod === 'ach' ? 'ACH' : 'Check'}</span>
                </li>
                <li className="flex items-center text-muted-foreground">
                  <CircleDashed className="h-5 w-5 mr-2" />
                  <span>Updating payment records</span>
                </li>
                <li className="flex items-center text-muted-foreground">
                  <CircleDashed className="h-5 w-5 mr-2" />
                  <span>Generating payment confirmation</span>
                </li>
              </ul>
              
              <div className="mt-4 border-t pt-4">
                <p className="text-sm text-foreground">
                  Payment processing typically takes 1-2 minutes. Please do not close this page.
                </p>
              </div>
            </div>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Additional Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="justify-start">
                    <FileText className="mr-2 h-4 w-4" />
                    Generate Payment Receipt
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <Send className="mr-2 h-4 w-4" />
                    Email Payment Notification
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <div className="flex justify-center">
              <Button 
                className="bg-brand-purple hover:bg-brand-dark-purple"
                onClick={handleNext}
              >
                Continue to Confirmation
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
      
      {step === 4 && (
        <Card className="mb-6">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-success/10 flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-success" />
            </div>
            <CardTitle className="text-xl">Payment Completed Successfully</CardTitle>
            <CardDescription>
              The royalty payment has been processed and recorded
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted/40 border rounded-md p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-medium text-brand-purple">Payment Summary</h3>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-foreground">Payment ID:</div>
                    <div className="font-medium">{paymentData.id}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-foreground">Amount:</div>
                    <div className="font-medium">{paymentData.amount}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-foreground">Date:</div>
                    <div className="font-medium">May 20, 2025</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-foreground">Method:</div>
                    <div className="font-medium capitalize">{paymentMethod}</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="font-medium text-brand-purple">Recipient Details</h3>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-foreground">Recipient:</div>
                    <div className="font-medium">{paymentData.recipient}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-foreground">Agreement:</div>
                    <div className="font-medium">{paymentData.agreement}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-foreground">Period:</div>
                    <div className="font-medium">{paymentData.period}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-foreground">Reference:</div>
                    <div className="font-medium">RF-04152025-001</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t">
                <h3 className="font-medium text-brand-purple mb-2">Next Steps</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <Check className="h-4 w-4 text-success mr-2" />
                    <span>Payment records have been updated automatically</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-4 w-4 text-success mr-2" />
                    <span>Email notification has been sent to the recipient</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-4 w-4 text-success mr-2" />
                    <span>Transaction records have been updated in the system</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="flex justify-center space-x-4">
              <Button 
                variant="outline"
                onClick={() => navigate(`/royalfin/details/payment/${paymentData.id}`)}
              >
                View Payment Details
              </Button>
              <Button 
                className="bg-brand-purple hover:bg-brand-dark-purple"
                onClick={() => navigate('/royalfin/payments')}
              >
                Return to Payments
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </MainLayout>
  );
};

export default RoyalFinPaymentProcess;
