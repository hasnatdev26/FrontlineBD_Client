
import { Link, useLocation } from "react-router-dom";
import {
  CheckCircle2,
  ShoppingBag,
  ArrowRight,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";

const Success = () => {
  const location = useLocation();

  const orderId =
    location.state?.orderId ||
    location.state?.order?.orderId ||
    location.state?.order?._id ||
    "";

  const total = location.state?.total;

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-12 flex items-center justify-center">
      <div className="w-full max-w-xl">

        <div className="border border-gray-200 bg-white shadow-sm overflow-hidden">

          {/* Success Header */}
          <div className="px-6 pt-10 pb-8 text-center">

            {/* Success Icon */}
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center bg-[#2563EB]">
              <CheckCircle2 size={48} className="text-white" />
            </div>

            {/* Badge */}
            <span className="inline-flex items-center gap-1.5 bg-[#2563EB] px-3 py-1 text-xs font-semibold text-white">
              <CheckCircle2 size={14} />
              Order Confirmed
            </span>

            <h1 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
              Thank You for Your Order!
            </h1>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
              Your order has been successfully placed.
              We will process your order and keep you updated.
            </p>

          </div>

          {/* Order Summary */}
          <div className="mx-5 mb-5 overflow-hidden border border-gray-200 sm:mx-7">

            <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-4 py-4">
              <h2 className="text-sm font-semibold text-gray-800">
                Order Summary
              </h2>

              <PackageCheck size={21} className="text-[#2563EB]" />
            </div>

            <div className="space-y-4 p-4">

              {/* Order ID */}
              {orderId && (
                <div className="flex justify-between items-center gap-3">
                  <span className="text-sm text-gray-500">
                    Order ID
                  </span>

                  <span className="text-sm font-semibold text-gray-800 break-all">
                    #{orderId}
                  </span>
                </div>
              )}

              {/* Total Amount */}
              {typeof total === "number" && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    Total Amount
                  </span>

                  <span className="text-lg font-bold text-[#2563EB]">
                    ৳{total.toFixed(2)}
                  </span>
                </div>
              )}

              {/* Order Status */}
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  Order Status
                </span>

                <span className="bg-[#2563EB] px-3 py-1 text-xs font-semibold text-white">
                  Confirmed
                </span>
              </div>

            </div>
          </div>

          {/* Security Message */}
          <div className="mx-5 mb-6 flex gap-3 bg-blue-50 p-4 sm:mx-7">
            <ShieldCheck
              size={20}
              className="shrink-0 text-[#2563EB]"
            />

            <p className="text-xs leading-5 text-gray-600">
              Your order information has been securely recorded.
              You can track your order from your purchase history.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 gap-3 px-5 pb-8 sm:grid-cols-2 sm:px-7">

            <Link
              to="/purchase-history"
              className="flex h-12 items-center justify-center gap-2 bg-[#2563EB] px-4 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              Purchase History
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/all-products"
              className="flex h-12 items-center justify-center gap-2 border border-gray-200 px-4 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              <ShoppingBag size={17} />
              Continue Shopping
            </Link>

          </div>

        </div>

        {/* Footer */}
        <p className="mt-5 text-center text-xs text-gray-400">
          Thank you for shopping with us! 💚
        </p>

      </div>
    </section>
  );
};

export default Success;
