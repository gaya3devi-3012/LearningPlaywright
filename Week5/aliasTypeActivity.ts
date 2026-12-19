//Union type alias class room activity

type PaymentMethods = 'UPI' | 'CreditCard' | 'PayPal'

function makePayment(paymentType:PaymentMethods) {
    
    console.log(`payment is successful using ${paymentType}`);
    
}
makePayment('UPI')
makePayment('CreditCard')