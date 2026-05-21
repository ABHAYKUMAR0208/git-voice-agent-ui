import React from "react";
import { CreditCard, Link2, Bell, CheckCircle } from "lucide-react";
import PageShell from "../components/layout/PageShell.jsx";

const STEPS = [
  { icon: CreditCard, iconBg: "bg-orange-400/10", iconColor: "text-orange-400", title: "Service Completed", desc: "Once fulfilled, the system calculates the total bill and prepares a payment request." },
  { icon: Link2,      iconBg: "bg-cyan-400/10",   iconColor: "text-cyan-400",   title: "Link Generated",   desc: "A secure payment link is automatically generated via PayU's API with exact amounts." },
  { icon: Bell,       iconBg: "bg-purple-400/10", iconColor: "text-purple-400", title: "Delivered to Guest",desc: "The payment link is delivered via SMS, WhatsApp, or email directly to the guest." },
  { icon: CheckCircle,iconBg: "bg-green-400/10",  iconColor: "text-green-400",  title: "Status Updated",   desc: "Upon completion, PayU sends a callback and updates the transaction status in HubSpot." },
];

export default function Payments({ navigate, pageMode }) {
  const content = (
    <section id="payments" className="border-t border-white/5 bg-card/50 py-24 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-cyan-400 block mb-4">Transactions</span>
        <h2 className="text-3xl font-bold text-white md:text-4xl mb-12">Seamless PayU Integration</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {STEPS.map(({ icon: Icon, iconBg, iconColor, title, desc }) => (
            <div key={title} className="p-6 rounded-2xl bg-card border border-white/5">
              <div className={`w-10 h-10 rounded-full ${iconBg} flex items-center justify-center mb-4`}>
                <Icon className={`${iconColor} w-5 h-5`} />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{title}</h3>
              <p className="text-sm text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  if (pageMode) {
    return (
      <PageShell
        navigate={navigate}
        badge="Transactions"
        title="Seamless Payments"
        subtitle="PayU integration delivers secure payment links to guests via SMS, WhatsApp or email — fully automated."
        glowColor="cyan"
      >
        {content}
      </PageShell>
    );
  }
  return content;
}
