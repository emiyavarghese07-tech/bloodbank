export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export interface BloodBank {
  id: string;
  name: string;
  address: string;
  district: string;
  phone: string;
  inventory: Record<BloodGroup, number>;
  isAvailable: boolean;
}

export interface Donor {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  district: string;
  phone: string;
  lastDonationDate: string;
  isAvailable: boolean;
}

export const DISTRICTS = [
  'Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 
  'Palakkad', 'Malappuram', 'Kannur', 'Alappuzha', 'Kottayam'
];

export const BLOOD_GROUPS: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const generateRandomPhone = () => {
  const prefix = ['9', '8', '7'];
  let phone = prefix[Math.floor(Math.random() * prefix.length)];
  for (let i = 0; i < 9; i++) {
    phone += Math.floor(Math.random() * 10);
  }
  return phone;
};

export const MOCK_BLOOD_BANKS: BloodBank[] = [
  {
    id: 'bb1',
    name: 'Government Medical College Blood Bank',
    address: 'Medical College PO, Thiruvananthapuram',
    district: 'Thiruvananthapuram',
    phone: '04712528300',
    isAvailable: true,
    inventory: { 'A+': 12, 'A-': 3, 'B+': 15, 'B-': 2, 'AB+': 8, 'AB-': 1, 'O+': 20, 'O-': 5 }
  },
  {
    id: 'bb2',
    name: 'General Hospital Blood Bank',
    address: 'Pallimukku, Kochi',
    district: 'Kochi',
    phone: '04842360001',
    isAvailable: true,
    inventory: { 'A+': 5, 'A-': 0, 'B+': 8, 'B-': 1, 'AB+': 4, 'AB-': 0, 'O+': 12, 'O-': 2 }
  },
  {
    id: 'bb3',
    name: 'IMA Blood Bank',
    address: 'IMA House, Kozhikode',
    district: 'Kozhikode',
    phone: '04952723145',
    isAvailable: true,
    inventory: { 'A+': 18, 'A-': 4, 'B+': 22, 'B-': 5, 'AB+': 10, 'AB-': 2, 'O+': 25, 'O-': 8 }
  },
  {
    id: 'bb4',
    name: 'Amala Institute Blood Centre',
    address: 'Amala Nagar, Thrissur',
    district: 'Thrissur',
    phone: '04872304000',
    isAvailable: false,
    inventory: { 'A+': 2, 'A-': 0, 'B+': 3, 'B-': 0, 'AB+': 1, 'AB-': 0, 'O+': 5, 'O-': 0 }
  },
  {
    id: 'bb5',
    name: 'Victoria Hospital Blood Bank',
    address: 'Cutcherry, Kollam',
    district: 'Kollam',
    phone: '04742742055',
    isAvailable: true,
    inventory: { 'A+': 10, 'A-': 2, 'B+': 12, 'B-': 2, 'AB+': 6, 'AB-': 1, 'O+': 15, 'O-': 4 }
  },
  {
    id: 'bb6',
    name: 'District Hospital Blood Bank',
    address: 'Palakkad Town',
    district: 'Palakkad',
    phone: '04912534502',
    isAvailable: true,
    inventory: { 'A+': 8, 'A-': 1, 'B+': 10, 'B-': 2, 'AB+': 5, 'AB-': 1, 'O+': 12, 'O-': 3 }
  },
  {
    id: 'bb7',
    name: 'MES Medical College Blood Bank',
    address: 'Perinthalmanna, Malappuram',
    district: 'Malappuram',
    phone: '04933258300',
    isAvailable: true,
    inventory: { 'A+': 15, 'A-': 3, 'B+': 18, 'B-': 4, 'AB+': 9, 'AB-': 2, 'O+': 22, 'O-': 6 }
  },
  {
    id: 'bb8',
    name: 'AKG Memorial Hospital',
    address: 'Talap, Kannur',
    district: 'Kannur',
    phone: '04972712214',
    isAvailable: true,
    inventory: { 'A+': 7, 'A-': 1, 'B+': 9, 'B-': 1, 'AB+': 4, 'AB-': 0, 'O+': 11, 'O-': 2 }
  },
  {
    id: 'bb9',
    name: 'Medical College Alappuzha',
    address: 'Vandanam, Alappuzha',
    district: 'Alappuzha',
    phone: '04772282015',
    isAvailable: true,
    inventory: { 'A+': 11, 'A-': 2, 'B+': 14, 'B-': 3, 'AB+': 7, 'AB-': 1, 'O+': 18, 'O-': 4 }
  },
  {
    id: 'bb10',
    name: 'Caritas Hospital Blood Bank',
    address: 'Thellakom, Kottayam',
    district: 'Kottayam',
    phone: '04812597311',
    isAvailable: true,
    inventory: { 'A+': 9, 'A-': 1, 'B+': 11, 'B-': 2, 'AB+': 5, 'AB-': 1, 'O+': 14, 'O-': 3 }
  },
  {
    id: 'bb11',
    name: 'Aster Medcity Blood Bank',
    address: 'Cheranalloor, Kochi',
    district: 'Kochi',
    phone: '04846699999',
    isAvailable: true,
    inventory: { 'A+': 25, 'A-': 6, 'B+': 30, 'B-': 8, 'AB+': 15, 'AB-': 4, 'O+': 40, 'O-': 12 }
  },
  {
    id: 'bb12',
    name: 'MIMS Hospital Kozhikode',
    address: 'Govindapuram, Kozhikode',
    district: 'Kozhikode',
    phone: '04952488000',
    isAvailable: true,
    inventory: { 'A+': 20, 'A-': 5, 'B+': 24, 'B-': 6, 'AB+': 12, 'AB-': 3, 'O+': 32, 'O-': 10 }
  },
  {
    id: 'bb13',
    name: 'Sree Chitra Blood Bank',
    address: 'Pattom, Thiruvananthapuram',
    district: 'Thiruvananthapuram',
    phone: '04712443152',
    isAvailable: true,
    inventory: { 'A+': 14, 'A-': 3, 'B+': 16, 'B-': 4, 'AB+': 8, 'AB-': 2, 'O+': 20, 'O-': 5 }
  },
  {
    id: 'bb14',
    name: 'Jubilee Mission Blood Centre',
    address: 'East Fort, Thrissur',
    district: 'Thrissur',
    phone: '04872432200',
    isAvailable: true,
    inventory: { 'A+': 10, 'A-': 2, 'B+': 12, 'B-': 2, 'AB+': 6, 'AB-': 1, 'O+': 15, 'O-': 4 }
  },
  {
    id: 'bb15',
    name: 'Nair Hospital Blood Bank',
    address: 'Asramam, Kollam',
    district: 'Kollam',
    phone: '04742766180',
    isAvailable: true,
    inventory: { 'A+': 6, 'A-': 1, 'B+': 7, 'B-': 1, 'AB+': 3, 'AB-': 0, 'O+': 10, 'O-': 2 }
  }
];

export const MOCK_DONORS: Donor[] = [
  { id: 'd1', name: 'Rahul Krishnan', bloodGroup: 'O+', district: 'Thiruvananthapuram', phone: generateRandomPhone(), lastDonationDate: '2024-01-15', isAvailable: true },
  { id: 'd2', name: 'Anjali Nair', bloodGroup: 'A+', district: 'Kochi', phone: generateRandomPhone(), lastDonationDate: '2024-02-10', isAvailable: true },
  { id: 'd3', name: 'Mohammed Fazil', bloodGroup: 'B+', district: 'Kozhikode', phone: generateRandomPhone(), lastDonationDate: '2023-12-05', isAvailable: false },
  { id: 'd4', name: 'Sreejith V', bloodGroup: 'O-', district: 'Thrissur', phone: generateRandomPhone(), lastDonationDate: '2024-03-01', isAvailable: true },
  { id: 'd5', name: 'Sneha George', bloodGroup: 'AB+', district: 'Kottayam', phone: generateRandomPhone(), lastDonationDate: '2024-02-20', isAvailable: true },
  { id: 'd6', name: 'Vivek Das', bloodGroup: 'A-', district: 'Kannur', phone: generateRandomPhone(), lastDonationDate: '2023-11-25', isAvailable: false },
  { id: 'd7', name: 'Priya Rajan', bloodGroup: 'B-', district: 'Alappuzha', phone: generateRandomPhone(), lastDonationDate: '2024-01-30', isAvailable: true },
  { id: 'd8', name: 'Arjun S', bloodGroup: 'O+', district: 'Palakkad', phone: generateRandomPhone(), lastDonationDate: '2024-03-12', isAvailable: true },
  { id: 'd9', name: 'Fathima Beevi', bloodGroup: 'AB-', district: 'Malappuram', phone: generateRandomPhone(), lastDonationDate: '2023-10-15', isAvailable: false },
  { id: 'd10', name: 'Kiran Kumar', bloodGroup: 'B+', district: 'Kollam', phone: generateRandomPhone(), lastDonationDate: '2024-02-05', isAvailable: true },
  { id: 'd11', name: 'Deepika M', bloodGroup: 'A+', district: 'Thiruvananthapuram', phone: generateRandomPhone(), lastDonationDate: '2024-02-14', isAvailable: true },
  { id: 'd12', name: 'Nikhil Paul', bloodGroup: 'O+', district: 'Kochi', phone: generateRandomPhone(), lastDonationDate: '2024-01-22', isAvailable: true },
  { id: 'd13', name: 'Sruthi K', bloodGroup: 'B+', district: 'Kozhikode', phone: generateRandomPhone(), lastDonationDate: '2024-03-05', isAvailable: true },
  { id: 'd14', name: 'Adarsh J', bloodGroup: 'A-', district: 'Thrissur', phone: generateRandomPhone(), lastDonationDate: '2024-02-28', isAvailable: true },
  { id: 'd15', name: 'Riya Jose', bloodGroup: 'AB+', district: 'Kottayam', phone: generateRandomPhone(), lastDonationDate: '2023-12-20', isAvailable: false },
  { id: 'd16', name: 'Abhijith R', bloodGroup: 'O-', district: 'Kollam', phone: generateRandomPhone(), lastDonationDate: '2024-01-10', isAvailable: true },
  { id: 'd17', name: 'Ammu S', bloodGroup: 'B-', district: 'Kannur', phone: generateRandomPhone(), lastDonationDate: '2024-03-08', isAvailable: true },
  { id: 'd18', name: 'Sajid M', bloodGroup: 'O+', district: 'Malappuram', phone: generateRandomPhone(), lastDonationDate: '2024-02-18', isAvailable: true },
  { id: 'd19', name: 'Meera N', bloodGroup: 'A+', district: 'Palakkad', phone: generateRandomPhone(), lastDonationDate: '2023-11-30', isAvailable: false },
  { id: 'd20', name: 'Vimal V', bloodGroup: 'AB-', district: 'Alappuzha', phone: generateRandomPhone(), lastDonationDate: '2024-02-12', isAvailable: true },
  { id: 'd21', name: 'Lakshmi P', bloodGroup: 'B+', district: 'Thiruvananthapuram', phone: generateRandomPhone(), lastDonationDate: '2024-01-05', isAvailable: true },
  { id: 'd22', name: 'Jithin K', bloodGroup: 'O-', district: 'Kochi', phone: generateRandomPhone(), lastDonationDate: '2024-03-10', isAvailable: true },
  { id: 'd23', name: 'Swapna T', bloodGroup: 'A+', district: 'Kozhikode', phone: generateRandomPhone(), lastDonationDate: '2024-02-25', isAvailable: true },
  { id: 'd24', name: 'Akhil B', bloodGroup: 'B-', district: 'Thrissur', phone: generateRandomPhone(), lastDonationDate: '2023-12-15', isAvailable: false },
  { id: 'd25', name: 'Divya S', bloodGroup: 'AB+', district: 'Kollam', phone: generateRandomPhone(), lastDonationDate: '2024-01-25', isAvailable: true },
  { id: 'd26', name: 'Rohit C', bloodGroup: 'O+', district: 'Kannur', phone: generateRandomPhone(), lastDonationDate: '2024-03-14', isAvailable: true },
  { id: 'd27', name: 'Shaji P', bloodGroup: 'A-', district: 'Malappuram', phone: generateRandomPhone(), lastDonationDate: '2024-02-08', isAvailable: true },
  { id: 'd28', name: 'Anupama R', bloodGroup: 'O-', district: 'Alappuzha', phone: generateRandomPhone(), lastDonationDate: '2023-10-20', isAvailable: false },
  { id: 'd29', name: 'Gokul S', bloodGroup: 'B+', district: 'Palakkad', phone: generateRandomPhone(), lastDonationDate: '2024-01-18', isAvailable: true },
  { id: 'd30', name: 'Sanjana L', bloodGroup: 'AB-', district: 'Kottayam', phone: generateRandomPhone(), lastDonationDate: '2024-03-02', isAvailable: true },
];
