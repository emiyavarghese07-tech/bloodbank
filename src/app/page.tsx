"use client";

import React, { useState, useMemo } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { RegistrationModal } from '@/components/RegistrationModal';
import { BloodBankCard } from '@/components/BloodBankCard';
import { DonorCard } from '@/components/DonorCard';
import { MOCK_BLOOD_BANKS, MOCK_DONORS, BLOOD_GROUPS, BloodGroup } from '@/data/mockData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Droplet, Search, FilterX, Hospital, UserRound } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BloodLinkApp() {
  const [selectedGroup, setSelectedGroup] = useState<BloodGroup | null>(null);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const availableDonorsCount = useMemo(() => 
    MOCK_DONORS.filter(d => d.isAvailable).length, []
  );

  const filteredBanks = useMemo(() => {
    if (!selectedGroup) return MOCK_BLOOD_BANKS;
    return MOCK_BLOOD_BANKS.filter(bank => bank.inventory[selectedGroup] > 0);
  }, [selectedGroup]);

  const filteredDonors = useMemo(() => {
    if (!selectedGroup) return MOCK_DONORS;
    return MOCK_DONORS.filter(donor => donor.bloodGroup === selectedGroup);
  }, [selectedGroup]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar 
        availableCount={availableDonorsCount} 
        onRegisterClick={() => setIsRegisterOpen(true)} 
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-secondary relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-40">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-1/2" />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              <Droplet className="w-3.5 h-3.5 fill-current" />
              Serving all 14 Districts
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
              Every Drop Counts. <br />
              <span className="text-primary">Find Blood Across Kerala</span> Instantly.
            </h1>
            <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Connect with registered blood banks and individual donors in your vicinity. 
              Always free, always open, always saving lives.
            </p>

            {/* Search/Filter Bar */}
            <div className="max-w-4xl mx-auto bg-white p-2 rounded-2xl shadow-2xl border border-white/10">
              <div className="flex flex-col md:flex-row items-center gap-2">
                <div className="flex items-center gap-3 px-4 py-3 border-b md:border-b-0 md:border-r border-slate-100 min-w-[200px]">
                  <Search className="w-5 h-5 text-slate-400" />
                  <span className="text-slate-500 font-medium whitespace-nowrap">Select Blood Group:</span>
                </div>
                <div className="flex-grow overflow-x-auto scrollbar-hide w-full">
                  <div className="flex gap-2 p-2">
                    {BLOOD_GROUPS.map((group) => (
                      <button
                        key={group}
                        onClick={() => setSelectedGroup(selectedGroup === group ? null : group)}
                        className={cn(
                          "min-w-[50px] h-10 rounded-lg font-bold text-sm transition-all flex items-center justify-center border",
                          selectedGroup === group 
                            ? "bg-primary border-primary text-white shadow-lg scale-110" 
                            : "bg-white border-slate-200 text-secondary hover:border-primary hover:text-primary"
                        )}
                      >
                        {group}
                      </button>
                    ))}
                  </div>
                </div>
                {selectedGroup && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setSelectedGroup(null)}
                    className="text-slate-400 hover:text-primary gap-1"
                  >
                    <FilterX className="w-4 h-4" />
                    Reset
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="container mx-auto px-4 -mt-10 relative z-20 mb-20">
          <Tabs defaultValue="banks" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="bg-white p-1 h-auto rounded-xl shadow-lg border">
                <TabsTrigger value="banks" className="px-8 py-3 rounded-lg flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
                  <Hospital className="w-4 h-4" />
                  Blood Banks
                  <span className="bg-slate-100 text-slate-500 rounded-full px-2 py-0.5 text-[10px] font-bold ml-1 group-data-[state=active]:bg-white group-data-[state=active]:text-primary">
                    {filteredBanks.length}
                  </span>
                </TabsTrigger>
                <TabsTrigger value="donors" className="px-8 py-3 rounded-lg flex items-center gap-2 data-[state=active]:bg-green-600 data-[state=active]:text-white">
                  <UserRound className="w-4 h-4" />
                  Individual Donors
                  <span className="bg-slate-100 text-slate-500 rounded-full px-2 py-0.5 text-[10px] font-bold ml-1">
                    {filteredDonors.length}
                  </span>
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="banks">
              {filteredBanks.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredBanks.map((bank) => (
                    <BloodBankCard key={bank.id} bank={bank} selectedGroup={selectedGroup} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-dashed border-slate-200">
                  <p className="text-slate-400 font-medium">No blood banks found for the selected group.</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="donors">
              {filteredDonors.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDonors.map((donor) => (
                    <DonorCard key={donor.id} donor={donor} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-dashed border-slate-200">
                  <p className="text-slate-400 font-medium">No donors found for the selected group in this area.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </section>
      </main>

      <Footer />
      <RegistrationModal 
        isOpen={isRegisterOpen} 
        onClose={() => setIsRegisterOpen(false)} 
      />
    </div>
  );
}
