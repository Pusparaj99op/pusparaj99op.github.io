import type { Metadata } from 'next';
import AirVenturesPage from '@/components/air/AirVenturesPage';

export const metadata: Metadata = {
  title: 'Ventures & AMC Thesis — Pranay Krupakar Gajbhiye',
  description:
    'Zorvain Street, BlackObsidian (AMC), and Devnovate UAE — systematic derivatives trading, risk architecture, and cross-border venture building across Nagpur and Dubai.',
};

export default function VenturesPage() {
  return <AirVenturesPage />;
}
