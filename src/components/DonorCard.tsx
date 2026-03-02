import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, User, Calendar } from 'lucide-react';
import { Donor } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface DonorCardProps {
  donor: Donor;
}

export const DonorCard: React.FC<DonorCardProps> = ({ donor }) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow border-l-4 border-l-green-500">
      <CardContent className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <User className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-secondary">{donor.name}</h3>
              <div className="flex items-center text-muted-foreground text-sm gap-1">
                <MapPin className="w-3 h-3" />
                <span>{donor.district}, Kerala</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={cn(
              "w-3 h-3 rounded-full",
              donor.isAvailable ? "bg-green-500 animate-pulse-green" : "bg-red-500"
            )} />
            <span className="text-xs font-medium">{donor.isAvailable ? 'Available Now' : 'Currently Unavailable'}</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-muted/30 rounded-lg p-3">
            <p className="text-xs text-muted-foreground uppercase font-semibold">Blood Group</p>
            <p className="text-xl font-bold text-primary">{donor.bloodGroup}</p>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <p className="text-xs text-muted-foreground uppercase font-semibold">Last Donation</p>
            <div className="flex items-center gap-1 mt-1">
              <Calendar className="w-3 h-3 text-muted-foreground" />
              <p className="text-sm font-medium">{format(new Date(donor.lastDonationDate), 'MMM d, yyyy')}</p>
            </div>
          </div>
        </div>

        <Button 
          className="w-full bg-secondary hover:bg-secondary/90 text-white gap-2"
          asChild
          disabled={!donor.isAvailable}
        >
          <a href={`tel:${donor.phone}`}>
            <Phone className="w-4 h-4" />
            Call Donor
          </a>
        </Button>
      </CardContent>
    </Card>
  );
};
