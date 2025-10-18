
import React from 'react';
import type { UserData } from '../types';

interface DigitalIdCardProps {
  user: UserData;
  onBack: () => void;
}

const DigitalIdCard: React.FC<DigitalIdCardProps> = ({ user, onBack }) => {
  const idNumber = `SMIT-${user.cnic.slice(-4)}-${new Date().getFullYear()}`;
  const issueDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  
  // Using an external service to generate QR code to avoid dependencies
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(`ID: ${idNumber}\nName: ${user.fullName}\nProgram: ${user.program}`)}`;

  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-primary mb-2">Registration Successful!</h2>
      <p className="text-gray-600 mb-6">Your Digital ID Card has been generated. A copy will be sent to your email and WhatsApp.</p>

      <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl shadow-2xl max-w-md mx-auto p-6 text-white font-mono relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full"></div>
        <div className="absolute -bottom-12 -left-8 w-40 h-40 bg-white/5 rounded-full"></div>
        
        <div className="flex justify-between items-center border-b-2 border-white/30 pb-3 mb-4">
          <h3 className="font-bold text-xl">SAYLANI IT MASS TRAINING</h3>
          <span className="text-xs bg-accent text-dark font-bold px-2 py-1 rounded">STUDENT ID</span>
        </div>
        
        <div className="flex space-x-4">
          <div className="flex-shrink-0">
            <img 
              src={qrCodeUrl}
              alt="QR Code" 
              className="w-32 h-32 rounded-lg border-4 border-white bg-white p-1"
            />
          </div>
          <div className="text-left space-y-2">
            <div>
              <p className="text-xs opacity-80">Name</p>
              <p className="font-bold text-lg leading-tight">{user.fullName}</p>
            </div>
            <div>
              <p className="text-xs opacity-80">Program</p>
              <p className="font-semibold text-md">{user.program}</p>
            </div>
            <div>
              <p className="text-xs opacity-80">ID Number</p>
              <p className="font-semibold text-md">{idNumber}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t-2 border-white/30 text-left flex justify-between items-center text-xs">
           <div>
              <p className="opacity-80">Issue Date</p>
              <p className="font-semibold">{issueDate}</p>
            </div>
            <div className="text-right">
              <p className="opacity-80">saylaniwelfare.com</p>
            </div>
        </div>
      </div>
      
      <button 
        onClick={onBack}
        className="mt-8 py-2 px-6 border border-primary text-primary rounded-md shadow-sm text-lg font-medium hover:bg-primary hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
      >
        Register Another Student
      </button>
    </div>
  );
};

export default DigitalIdCard;
