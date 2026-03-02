import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Building2 } from 'lucide-react';
import { BloodBank, BloodGroup } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface BloodBankCardProps {
  bank: BloodBank;
  selectedGroup: BloodGroup | null;
}

export const BloodBankCard: React.FC<BloodBankCardProps> = ({ bank, selectedGroup }) => {
  const units = selectedGroup ? bank.inventory[selectedGroup] : 0;
  
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow border-l-4 border-l-primary">
      <CardContent className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Building2 className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-secondary line-clamp-1">{bank.name}</h3>
              <div className="flex items-center text-muted-foreground text-sm gap-1">
                <MapPin className="w-3 h-3" />
                <span>{bank.district}, Kerala</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={cn(
              "w-3 h-3 rounded-full",
              bank.isAvailable ? "bg-green-500 animate-pulse-green" : "bg-red-500"
            )} />
            <span className="text-xs font-medium">{bank.isAvailable ? 'Stock Available' : 'Out of Stock'}</span>
          </div>
        </div>
        
        <div className="bg-muted/30 rounded-lg p-3 mb-4 flex justify-between items-center">
          <div>
            <p className="text-xs text-muted-foreground uppercase font-semibold">Available Units</p>
            <p className="text-2xl font-bold text-secondary">{units} <span className="text-sm font-normal text-muted-foreground">units of {selectedGroup || 'Any'}</span></p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground uppercase font-semibold">Address</p>
            <p className="text-xs max-w-[150px] leading-tight mt-1">{bank.address}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button 
            className="flex-1 bg-secondary hover:bg-secondary/90 text-white gap-2"
            asChild
          >
            <a href={`tel:${bank.phone}`}>
              <Phone className="w-4 h-4" />
              Contact Now
            </a>
          </Button>
          <Button variant="outline" className="flex-1" asChild>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(bank.name + ' ' + bank.address)}`} target="_blank" rel="noopener noreferrer">
              View Map
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
