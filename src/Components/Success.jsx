
import { Link, useLocation } from "react-router-dom";
import {
  CheckCircle2,
  ShoppingBag,
  ArrowRight,
  PackageCheck,
  Clock3,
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
    <section className="min-h-screen bg-gradient-to-b from-[#EFF6FF] via-white to-white px-4 py-10 sm:py-16 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        {/* Main Card */}
        <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
          
          {/* Top Accent */}
          <div className="h-1.5 w-full bg-[#2563EB]" />

          <div className="px-5 py-8 text-center sm:px-10 sm:py-12">

            {/* Success Icon */}
            <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-[#2563EB]/10 animate-pulse" />

              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-lg shadow-[#2563EB]/20">
                <CheckCircle2 size={48} strokeWidth={2.2} />
              </div>
            </div>

            {/* Badge */}
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/15 bg-[#2563EB]/10 px-4 py-1.5 text-xs font-bold text-[#2563EB]">
              <CheckCircle2 size={14} />
              Order Confirmed
            </div>

            {/* Heading */}
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Thank You for Your Order!
            </h1>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-500 sm:text-base">
              Your order has been successfully received. We’re preparing it
              for processing and will keep you updated about your order status.
            </p>

            {/* Order Details */}
            <div className="mt-8 overflow-hidden rounded-xl border border-gray-100 bg-gray-50/80 text-left">

              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-4 sm:px-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Order Summary
                  </p>

                  {orderId && (
                    <p className="mt-1 font-mono text-sm font-bold text-gray-900">
                      #{orderId}
                    </p>
                  )}
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB]">
                  <PackageCheck size={20} />
                </div>
              </div>

              {/* Details */}
              <div className="divide-y divide-gray-200/70">

                {/* Order ID */}
                {orderId && (
                  <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-500 shadow-sm">
                        <PackageCheck size={17} />
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">Order ID</p>
                        <p className="mt-0.5 font-mono text-sm font-semibold text-gray-800">
                          #{orderId}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Total */}
                {typeof total === "number" && (
                  <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-5">
                    <div>
                      <p className="text-xs text-gray-400">Total Amount</p>
                      <p className="mt-0.5 text-sm font-semibold text-gray-800">
                        Order Total
                      </p>
                    </div>

                    <p className="text-lg font-extrabold text-[#2563EB]">
                      ৳{total.toFixed(2)}
                    </p>
                  </div>
                )}

                {/* Status */}
                <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-500 shadow-sm">
                      <Clock3 size={17} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Order Status</p>
                      <p className="mt-0.5 text-sm font-semibold text-gray-800">
                        Successfully Received
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Confirmed
                  </span>
                </div>
              </div>
            </div>

            {/* Trust Message */}
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#2563EB]/10 bg-[#2563EB]/5 px-4 py-3 text-left">
              <div className="mt-0.5 shrink-0 text-[#2563EB]">
                <ShieldCheck size={19} />
              </div>

              <p className="text-xs leading-5 text-gray-600 sm:text-sm">
                Your order information has been securely recorded. You can
                track your order anytime from your purchase history.
              </p>
            </div>

            {/* Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">

              <Link
                to="/purchase-history"
                className="group flex h-12 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-bold text-white shadow-md shadow-[#2563EB]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-lg"
              >
                View Purchase History
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/all-products"
                className="flex h-12 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-5 text-sm font-bold text-gray-700 transition-all duration-200 hover:border-[#2563EB]/30 hover:bg-[#2563EB]/5 hover:text-[#2563EB]"
              >
                <ShoppingBag size={17} />
                Continue Shopping
              </Link>

            </div>

            {/* Bottom Note */}
            <p className="mt-7 text-xs text-gray-400">
              Thank you for shopping with us. We appreciate your trust and
              support. 💚
            </p>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Success;
