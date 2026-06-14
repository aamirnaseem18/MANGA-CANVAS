'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, HelpCircle } from 'lucide-react';
import { Button } from '@/components/CustomUI';

interface PageProps {
  params: Promise<{ type: string }>;
}

export default function PoliciesPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const type = resolvedParams.type.toLowerCase();

  const getPolicyContent = () => {
    switch (type) {
      case 'privacy':
        return {
          title: 'Privacy Policy',
          update: 'Last updated: June 14, 2026',
          sections: [
            {
              heading: '1. Information We Collect',
              text: 'We collect your name, shipping address, email address, phone number, and transaction logs when you check out. This information is required to process and print your custom apparel orders.',
            },
            {
              heading: '2. How We Use Information',
              text: 'Your details are processed to complete transactions via Razorpay, trigger order printing via Print-on-Demand providers (Qikink, Printrove, Printful), and dispatch notifications via Resend email logs.',
            },
            {
              heading: '3. Data Security',
              text: 'Manga Canvas utilizes MongoDB Atlas database configurations with TLS encryption. We do not store or process payment card details directly; all processing is secured by Razorpay.',
            },
          ],
        };
      case 'refund':
        return {
          title: 'Refund & Exchange Policy',
          update: 'Last updated: June 14, 2026',
          sections: [
            {
              heading: '1. Print-on-Demand Disclaimer',
              text: 'All apparel and canvas products sold on Manga Canvas are custom printed on-demand. Due to the personalized nature of these prints, we do not accept returns or exchanges for customer size selection mistakes.',
            },
            {
              heading: '2. Damaged or Misprinted Items',
              text: 'If your order arrives damaged, misprinted, or exhibits quality issues, we will gladly send a free replacement order. Please contact our support team at support@mangacanvas.com with photos of the issue within 10 days of delivery.',
            },
            {
              heading: '3. Cancellation Policy',
              text: 'Orders are sent to our POD queue automatically within 1 hour of payment confirmation. You can request order cancellation or shipping address changes within 45 minutes of checkout.',
            },
          ],
        };
      case 'shipping':
        return {
          title: 'Shipping & Delivery Policy',
          update: 'Last updated: June 14, 2026',
          sections: [
            {
              heading: '1. Production Timelines',
              text: 'Because each garment is printed to order, please allow 2-3 business days for order creation and quality inspection before shipping.',
            },
            {
              heading: '2. Shipping Fees',
              text: 'We charge a flat shipping fee of ₹100 for orders under ₹999. Orders of ₹999 and above are eligible for Free Standard Delivery across India.',
            },
            {
              heading: '3. Delivery Windows',
              text: 'Domestic delivery in India takes 3-5 business days once shipped. International delivery windows vary from 7-15 days depending on the selected destination courier.',
            },
          ],
        };
      case 'terms':
      default:
        return {
          title: 'Terms & Conditions',
          update: 'Last updated: June 14, 2026',
          sections: [
            {
              heading: '1. Intellectual Property',
              text: 'All custom manga sketches, anime mecha compilations, logos, and website layouts are copyrighted by Manga Canvas. Any unauthorized commercial duplication is strictly prohibited.',
            },
            {
              heading: '2. Order Acceptance',
              text: 'Manga Canvas reserves the right to reject or cancel custom printing orders that violate copyright laws, contain offensive hate speech, or present suspicious payment records.',
            },
            {
              heading: '3. Limitation of Liability',
              text: 'Manga Canvas shall not be held liable for courier delays, natural disasters affecting logistics, or custom clearance fees incurred by international buyers.',
            },
          ],
        };
    }
  };

  const content = getPolicyContent();

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 flex-1 w-full flex flex-col gap-12">
      
      {/* Back to Home */}
      <div>
        <Link href="/" className="inline-flex items-center gap-2 text-xs text-white/50 hover:text-white transition-all font-semibold uppercase tracking-wider">
          <ArrowLeft size={14} /> Back to Home
        </Link>
      </div>

      {/* Title */}
      <div className="flex flex-col gap-2 border-b border-white/10 pb-6">
        <span className="text-xs text-accent font-bold tracking-widest uppercase font-mono">{content.update}</span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">{content.title}</h1>
      </div>

      {/* Content Sections */}
      <div className="flex flex-col gap-8">
        {content.sections.map((sec, i) => (
          <div key={i} className="flex flex-col gap-3">
            <h3 className="font-extrabold text-white text-lg uppercase tracking-tight">{sec.heading}</h3>
            <p className="text-sm text-white/60 leading-relaxed font-light">{sec.text}</p>
          </div>
        ))}
      </div>

      {/* Help Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 mt-8 bg-[#121214]/20">
        <div className="flex items-center gap-3">
          <HelpCircle className="text-accent" size={24} />
          <div className="flex flex-col">
            <h4 className="font-bold text-sm text-white">Have questions about our guidelines?</h4>
            <p className="text-xs text-white/40">We are here to help clear up any legal or size chart ambiguities.</p>
          </div>
        </div>
        <Link href="/contact">
          <Button variant="outline" size="sm">Contact Crew</Button>
        </Link>
      </div>

    </div>
  );
}
