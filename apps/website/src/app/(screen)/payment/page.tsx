'use client';
import { Layout } from '../../../components/blocks/Layout';
import { useGlobal } from '@corpcare/shared-api';

export default function PaymentUI() {
  const global = useGlobal();
  return (
    <Layout global={global}>
      <PaymentPage></PaymentPage>
    </Layout>
  );
}

function PaymentPage() {
  return (
    <div className="flex justify-center items-center p-6 pt-0">
      <div className="w-full min-w-4xl bg-white rounded-2xl shadow-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="bg-[#ffefde] p-4 rounded-xl w-full">
            <p className="text-base font-medium text-[#6b4f3f]">
              Merchant: CORPCARE INVESTMENT ADVISORY PRIVATE LIMITED
            </p>
            <p className="text-sm text-[#8a6d5c]">
              UPI ID: corpcare.ia@validicici
            </p>
          </div>
          <img src="/images/QR-Corpcare.jpeg" alt="QR" className="w-48 h-48" />
        </div>

        <div className="flex flex-col space-y-4">
          <h3 className="text-xl font-semibold text-[#6b4f3f]">
             How to Pay Safely
          </h3>
          <ul className="text-sm text-[#8a6d5c] space-y-2 list-disc list-inside">
            <li>Open your UPI app (GPay, PhonePe, Paytm, BHIM, etc)</li>
            <li>Scan the official company QR shown here</li>
            <li>Ensure merchant name matches our company</li>
            <li>Verify UPI ID before confirming payment</li>
            <li>We never ask payment to personal accounts</li>
          </ul>

          <div className="bg-[#fff3e6] p-4 rounded-xl border border-[#d18a4d]">
            <p className="text-xs text-[#6b4f3f] font-medium">
              ⚠️ Notes: If UPI app shows a different name or ID, cancel &
              report. Check site domain before paying.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
