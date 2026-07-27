import { forwardRef } from 'react';
import type { InvoiceData, InvoiceTemplate, PastelColor } from '@/types';
import SimpleTemplate from '@/templates/SimpleTemplate';
import TableTemplate from '@/templates/TableTemplate';
import MinimalistTemplate from '@/templates/MinimalistTemplate';
import ModernTemplate from '@/templates/ModernTemplate';
import ClassicTemplate from '@/templates/ClassicTemplate';

interface InvoicePreviewProps {
  data: InvoiceData;
  template: InvoiceTemplate;
  color: PastelColor;
  invoiceNumber: string;
}

const InvoicePreview = forwardRef<HTMLDivElement, InvoicePreviewProps>(
  ({ data, template, color, invoiceNumber }, ref) => {
    const commonProps = { data, color, invoiceNumber };

    return (
      <div
        ref={ref}
        className="bg-white shadow-[0_10px_40px_rgba(0,0,0,0.06)] rounded-2xl overflow-hidden border border-gray-100"
        style={{ width: '100%' }}
      >
        {template === 'simple' && <SimpleTemplate {...commonProps} />}
        {template === 'table' && <TableTemplate {...commonProps} />}
        {template === 'minimalist' && <MinimalistTemplate {...commonProps} />}
        {template === 'modern' && <ModernTemplate {...commonProps} />}
        {template === 'classic' && <ClassicTemplate {...commonProps} />}
      </div>
    );
  }
);

InvoicePreview.displayName = 'InvoicePreview';
export default InvoicePreview;
