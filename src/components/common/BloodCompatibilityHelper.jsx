import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Droplet } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';
import { BLOOD_COMPATIBILITY } from '../../utils/donorUtils';
import { Badge, Button, Card, Eyebrow, Heading, Text } from './index';

/**
 * Interactive Blood Compatibility Helper ("Who can donate to whom").
 */
export function BloodCompatibilityHelper({ onFilterGroup, selectedGroup }) {
  const [patientGroup, setPatientGroup] = useState(selectedGroup || 'A+');
  const navigate = useNavigate();
  const { t } = useLanguage();

  React.useEffect(() => {
    if (selectedGroup) setPatientGroup(selectedGroup);
  }, [selectedGroup]);

  const compatibleDonors = BLOOD_COMPATIBILITY[patientGroup] || [patientGroup];

  const handleFindCompatible = () => {
    if (onFilterGroup) {
      onFilterGroup(patientGroup);
    } else {
      navigate(`/donors?compatible=${encodeURIComponent(patientGroup)}`);
    }
  };

  return (
    <Card className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <Eyebrow icon={Droplet}>{t('compatEyebrow')}</Eyebrow>
          <Heading as="h3" size="h4" className="mt-2">
            {t('compatTitle')}
          </Heading>
          <Text variant="muted">{t('compatSubtitle')}</Text>
        </div>

        <Button size="sm" rightIcon={ArrowRight} onClick={handleFindCompatible}>
          {t('compatBtn')}
        </Button>
      </div>

      {/* Patient Group Selector */}
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
        {BLOOD_GROUPS.map((group) => (
          <button
            key={group}
            type="button"
            onClick={() => setPatientGroup(group)}
            className={`min-h-11 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
              patientGroup === group
                ? 'border-[#DC2626] bg-[#DC2626] text-white shadow-sm'
                : 'border-[#E5E7EB] bg-[#F9FAFB] text-[#111827] hover:border-[#DC2626]/40 hover:bg-[#FEF2F2] hover:text-[#DC2626]'
            }`}
          >
            {group}
          </button>
        ))}
      </div>

      {/* Compatible Donor Groups Display */}
      <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
          {t('patientLabel')}{' '}
          <span className="text-[#DC2626] font-extrabold">{patientGroup}</span>{' '}
          {t('compatReceiveFrom')}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {compatibleDonors.map((donorGroup) => (
            <Badge key={donorGroup} variant="solid" className="px-3 py-1 text-xs font-bold">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {donorGroup}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
