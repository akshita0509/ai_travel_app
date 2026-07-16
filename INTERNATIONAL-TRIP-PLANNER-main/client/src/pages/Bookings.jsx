import React, { useState } from 'react';
import { Ticket, Plus, Trash2, Calendar, CreditCard, ShieldCheck, RefreshCw, AlertCircle, Building, Plane, Landmark, Car, DollarSign, Check, HelpCircle, ArrowRight, UserCheck, Smartphone, Bell, Loader2, Sparkles, Gift } from 'lucide-react';

const bookingTypes = ['Flight', 'Hotel', 'Cab', 'Activity', 'Car Rental'];

export default function Bookings({ trips, activeTripId, activeTrip, onSelectTrip, onUpdateTripDetails, API_URL }) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  // Add booking generic form fields
  const [type, setType] = useState('Hotel');
  const [provider, setProvider] = useState('');
  const [price, setPrice] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [status, setStatus] = useState('Pending');
  const [formError, setFormError] = useState('');
  const [formLoading, setFormLoading] = useState(false);

  // Flight-specific form fields
  const [flightNumber, setFlightNumber] = useState('');
  const [depAirport, setDepAirport] = useState('');
  const [arrAirport, setArrAirport] = useState('');
  const [depTime, setDepTime] = useState('');
  const [seatNumber, setSeatNumber] = useState('');
  const [cabinClass, setCabinClass] = useState('Economy');

  // Hotel-specific form fields
  const [roomType, setRoomType] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guestsCount, setGuestsCount] = useState('2');
  const [amenities, setAmenities] = useState('');
  const [hotelAddress, setHotelAddress] = useState('');

  // Cab-specific form fields
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [driverName, setDriverName] = useState('');
  const [licensePlate, setLicensePlate] = useState('');

  // Generic details field for fallback
  const [genericDetails, setGenericDetails] = useState('');

  // Payment simulated checkout state
  const [checkoutStep, setCheckoutStep] = useState(1); // 1: WhatsApp Verification, 2: Credit Card Checkout, 3: Success
  const [phoneNumber, setPhoneNumber] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [whatsappBanner, setWhatsappBanner] = useState('');
  const [otpError, setOtpError] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);

  // Credit Card checkout form fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [payError, setPayError] = useState('');
  const [payLoading, setPayLoading] = useState(false);
  const [promoType, setPromoType] = useState('5% Wallet');

  const handleAddBooking = async (e) => {
    e.preventDefault();
    if (!activeTripId || !provider || price === undefined || !date) return;
    setFormLoading(true);
    setFormError('');

    let detailsPayload = '';
    try {
      if (type === 'Flight') {
        detailsPayload = JSON.stringify({
          flightNumber,
          depAirport: depAirport.toUpperCase(),
          arrAirport: arrAirport.toUpperCase(),
          depTime,
          seatNumber: seatNumber.toUpperCase(),
          cabinClass
        });
      } else if (type === 'Hotel') {
        detailsPayload = JSON.stringify({
          roomType,
          checkInDate,
          checkOutDate,
          guestsCount: parseInt(guestsCount) || 2,
          amenities,
          hotelAddress
        });
      } else if (type === 'Cab') {
        detailsPayload = JSON.stringify({
          pickupLocation,
          dropoffLocation,
          pickupTime,
          driverName,
          licensePlate
        });
      } else {
        detailsPayload = JSON.stringify({
          note: genericDetails
        });
      }
    } catch (err) {
      setFormError('Failed to serialize booking details.');
      setFormLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/bookings/${activeTripId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ type, provider, details: detailsPayload, price: parseFloat(price), date, status })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to add booking');

      onUpdateTripDetails(activeTripId);
      setShowAddModal(false);
      resetForm();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setFormLoading(false);
    }
  };

  const resetForm = () => {
    setProvider('');
    setPrice('');
    setType('Hotel');
    setStatus('Pending');
    setFlightNumber('');
    setDepAirport('');
    setArrAirport('');
    setDepTime('');
    setSeatNumber('');
    setCabinClass('Economy');
    setRoomType('');
    setCheckInDate('');
    setCheckOutDate('');
    setGuestsCount('2');
    setAmenities('');
    setHotelAddress('');
    setPickupLocation('');
    setDropoffLocation('');
    setPickupTime('');
    setDriverName('');
    setLicensePlate('');
    setGenericDetails('');
    setFormError('');
  };

  const handleDeleteBooking = async (bookingId) => {
    if (!confirm('Are you sure you want to delete this booking?')) return;

    try {
      const response = await fetch(`${API_URL}/api/bookings/${activeTripId}/${bookingId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.ok) {
        onUpdateTripDetails(activeTripId);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenPay = (booking) => {
    setSelectedBooking(booking);
    setCheckoutStep(1);
    setPhoneNumber('');
    setGeneratedOtp('');
    setEnteredOtp('');
    setWhatsappBanner('');
    setOtpError('');
    setCardNumber('');
    setCardName('');
    setCardExpiry('');
    setCardCvv('');
    setPayError('');
    setPromoType('5% Wallet');
    setShowPayModal(true);
  };

  const handleSendWhatsappOtp = () => {
    if (!phoneNumber) {
      setOtpError('Please enter your phone number.');
      return;
    }
    setOtpLoading(true);
    setOtpError('');

    setTimeout(() => {
      const code = Math.floor(1000 + Math.random() * 9000).toString();
      setGeneratedOtp(code);
      setOtpLoading(false);
      
      // Trigger a green floating lockscreen notification toast
      setWhatsappBanner(`💬 WhatsApp from Wanderlust: Your verification code is ${code}. Do not share this OTP.`);
      
      // Auto-clear notification banner after 12s
      setTimeout(() => {
        setWhatsappBanner('');
      }, 12000);
    }, 1000);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (!enteredOtp) {
      setOtpError('Enter the 4-digit code.');
      return;
    }
    if (enteredOtp !== generatedOtp) {
      setOtpError('Invalid verification code. Try again.');
      return;
    }
    setOtpError('');
    setWhatsappBanner('');
    setCheckoutStep(2); // Proceed to CC checkout step
  };

  const handleProcessPayment = async (e) => {
    e.preventDefault();
    if (!cardNumber || !cardName || !cardExpiry || !cardCvv) {
      setPayError('Please fill in card details.');
      return;
    }
    setPayLoading(true);
    setPayError('');

    setTimeout(async () => {
      try {
        const txnId = 'WNDR' + Math.random().toString(36).substr(2, 9).toUpperCase();

        const bookingRes = await fetch(`${API_URL}/api/bookings/${activeTripId}/${selectedBooking.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({ status: 'Paid', confirmationNumber: txnId })
        });

        if (!bookingRes.ok) throw new Error('Failed to update status.');

        let category = 'Other';
        if (selectedBooking.type === 'Flight') category = 'Flights';
        else if (selectedBooking.type === 'Hotel') category = 'Accommodation';
        else if (selectedBooking.type === 'Activity') category = 'Activities';
        else if (selectedBooking.type === 'Cab') category = 'Transport';

        const expenseRes = await fetch(`${API_URL}/api/tracker/${activeTripId}/expenses`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({
            description: `${selectedBooking.type} Booking: ${selectedBooking.provider}`,
            amount: selectedBooking.price,
            currency: 'USD',
            category: category,
            date: selectedBooking.date
          })
        });

        setCheckoutStep(3); // Success Screen
        onUpdateTripDetails(activeTripId);

        setTimeout(() => {
          setShowPayModal(false);
          setSelectedBooking(null);
        }, 2000);
      } catch (err) {
        setPayError(err.message || 'Payment failed.');
      } finally {
        setPayLoading(false);
      }
    }, 1500);
  };

  // Helper to safely parse JSON details
  const parseDetails = (jsonStr) => {
    try {
      return JSON.parse(jsonStr);
    } catch (e) {
      return { note: jsonStr };
    }
  };

  const getStatusBadge = (bStatus) => {
    switch (bStatus) {
      case 'Paid':
        return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold';
      case 'Confirmed':
        return 'bg-primary-500/10 border-primary-500/20 text-primary-500 dark:text-primary-400 font-semibold';
      default:
        return 'bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400 font-semibold animate-pulse-slow';
    }
  };

  const bookingsList = activeTrip?.bookings || [];
  const pendingTotal = bookingsList.filter(b => b.status === 'Pending').reduce((sum, b) => sum + b.price, 0);
  const paidTotal = bookingsList.filter(b => b.status === 'Paid').reduce((sum, b) => sum + b.price, 0);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-fade-in relative">
      
      {/* Floating WhatsApp Notification (SMS Simulator) */}
      {whatsappBanner && (
        <div className="fixed top-5 right-5 z-[99999] max-w-sm w-full bg-emerald-600 text-white font-semibold text-xs rounded-xl shadow-2xl p-4 border border-emerald-500/30 flex items-start gap-3.5 animate-bounce select-none">
          <Bell className="h-5 w-5 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="text-[10px] tracking-wide uppercase text-emerald-200 block">WhatsApp Notification</span>
            <p className="leading-relaxed">{whatsappBanner}</p>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display text-slate-900 dark:text-white">Bookings & Payments</h1>
          <p className="text-slate-500 dark:text-slate-400">Direct booking registers, airport codes, hotel check-ins, and checkout verify logs</p>
        </div>

        {/* Trip selector */}
        <div className="relative font-semibold">
          <select
            value={activeTripId || ''}
            onChange={(e) => onSelectTrip(Number(e.target.value))}
            className="glass-input pr-10 appearance-none text-slate-800 dark:text-white bg-white dark:bg-slate-950"
          >
            <option value="" disabled>Select active trip...</option>
            {trips.map(t => (
              <option key={t.id} value={t.id}>{t.title} ({t.destination})</option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
            <Calendar className="h-4.5 w-4.5" />
          </div>
        </div>
      </div>

      {!activeTripId ? (
        <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center max-w-md mx-auto">
          <Ticket className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-950 dark:text-white font-display">No Trip Selected</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
            Select a trip from the dropdown above to manage direct reservations and start payment simulations.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Summary Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex justify-between items-center">
              <div>
                <span className="text-xs text-slate-500 font-semibold tracking-wide uppercase">All Reservations</span>
                <h3 className="text-2xl font-extrabold text-slate-950 dark:text-white mt-1">{bookingsList.length} Booked</h3>
              </div>
              <Ticket className="h-9 w-9 text-primary-500" />
            </div>

            <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex justify-between items-center">
              <div>
                <span className="text-xs text-slate-500 font-semibold tracking-wide uppercase">Pending Checkout</span>
                <h3 className="text-2xl font-extrabold text-amber-500 mt-1">${pendingTotal.toFixed(2)}</h3>
              </div>
              <DollarSign className="h-9 w-9 text-amber-500" />
            </div>

            <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex justify-between items-center">
              <div>
                <span className="text-xs text-slate-500 font-semibold tracking-wide uppercase">Completed Payments</span>
                <h3 className="text-2xl font-extrabold text-emerald-500 mt-1">${paidTotal.toFixed(2)}</h3>
              </div>
              <CreditCard className="h-9 w-9 text-emerald-500" />
            </div>
          </div>

          {/* Bookings Card Deck */}
          <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-slate-950 dark:text-white font-display">Active Reservations</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Manage boarding flight passes, hotel check-ins, and direct schedules</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="glass-button flex items-center gap-1.5 py-2 px-4 text-xs font-semibold animate-pulse-slow"
              >
                <Plus className="h-4 w-4" />
                <span>Direct Booking</span>
              </button>
            </div>

            {bookingsList.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <Ticket className="h-10 w-10 mx-auto mb-2 text-slate-300" />
                <p className="text-sm">No reservations logged yet. Register flight details or accommodation logs above.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {bookingsList.map((booking) => {
                  const info = parseDetails(booking.details);
                  
                  // Render Boarding Pass style card for Flight
                  if (booking.type === 'Flight') {
                    return (
                      <div key={booking.id} className="glass-panel hover:shadow-xl transition-all duration-300 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl overflow-hidden flex flex-col sm:flex-row h-fit font-mono relative">
                        {/* Boarding ticket body */}
                        <div className="flex-1 p-5 space-y-4">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <span className="p-1.5 bg-primary-600/10 rounded-lg text-primary-500"><Plane className="h-4 w-4" /></span>
                              <span className="font-bold text-xs uppercase tracking-widest text-slate-400">{info.cabinClass || 'CLASS'}</span>
                            </div>
                            <span className={`text-[9px] uppercase tracking-widest px-2 py-0.5 rounded border ${getStatusBadge(booking.status)}`}>
                              {booking.status}
                            </span>
                          </div>

                          {/* Airport Codes Routing */}
                          <div className="flex items-center justify-between text-center select-none py-1">
                            <div>
                              <h4 className="text-2xl font-black text-slate-900 dark:text-white leading-none">{info.depAirport || 'DEP'}</h4>
                              <span className="text-[9px] text-slate-400 font-bold block mt-1">DEPARTURE</span>
                            </div>
                            <div className="flex-1 flex flex-col items-center justify-center relative px-4">
                              <span className="text-[8px] text-slate-400 font-semibold mb-1">{info.flightNumber || 'FLIGHT'}</span>
                              <div className="w-full border-t-2 border-dashed border-slate-200 dark:border-slate-800 relative">
                                <Plane className="h-4.5 w-4.5 text-primary-500 absolute -top-2 left-[calc(50%-9px)] bg-white dark:bg-slate-900 px-0.5 rotate-90" />
                              </div>
                            </div>
                            <div>
                              <h4 className="text-2xl font-black text-slate-900 dark:text-white leading-none">{info.arrAirport || 'ARR'}</h4>
                              <span className="text-[9px] text-slate-400 font-bold block mt-1">ARRIVAL</span>
                            </div>
                          </div>

                          {/* Details Row */}
                          <div className="grid grid-cols-3 gap-2.5 text-[10px] border-t border-slate-100 dark:border-slate-800/80 pt-4">
                            <div>
                              <span className="text-slate-400 block font-bold">AIRLINE</span>
                              <span className="font-extrabold text-slate-800 dark:text-slate-200 uppercase truncate block">{booking.provider}</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block font-bold">DEPT TIME</span>
                              <span className="font-extrabold text-slate-800 dark:text-slate-200 block">{info.depTime || 'N/A'}</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block font-bold">SEAT</span>
                              <span className="font-extrabold text-primary-500 block">{info.seatNumber || 'N/A'}</span>
                            </div>
                            {booking.confirmation_number && (
                              <div className="col-span-3">
                                <span className="text-slate-400 block font-bold">CONFIRMATION NUMBER</span>
                                <span className="font-mono text-[9px] text-emerald-500 block truncate">{booking.confirmation_number}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Strikethrough Tear-off tab separator line */}
                        <div className="hidden sm:flex flex-col items-center justify-between py-2 shrink-0">
                          <div className="w-4 h-4 bg-slate-50 dark:bg-[#0a0f24] rounded-full -mt-4 border-b border-slate-200 dark:border-slate-800"></div>
                          <div className="w-0.5 h-full border-r border-dashed border-slate-200 dark:border-slate-800"></div>
                          <div className="w-4 h-4 bg-slate-50 dark:bg-[#0a0f24] rounded-full -mb-4 border-t border-slate-200 dark:border-slate-800"></div>
                        </div>

                        {/* Card Tear-off Stub */}
                        <div className="w-full sm:w-40 p-5 bg-slate-100/40 dark:bg-slate-950/20 border-t sm:border-t-0 sm:border-l border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between items-center sm:text-center shrink-0">
                          <div className="w-full text-left sm:text-center">
                            <span className="text-[8px] text-slate-400 font-bold block">FARE PRICE</span>
                            <span className="text-lg font-black text-slate-900 dark:text-white block mt-1">${booking.price.toFixed(2)}</span>
                            <span className="text-[7px] text-slate-400 font-semibold block mt-0.5">DATE: {booking.date}</span>
                          </div>
                          
                          <div className="w-full flex sm:flex-col gap-2 justify-between items-center mt-4">
                            <button
                              onClick={() => handleDeleteBooking(booking.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors order-2 sm:order-1"
                              title="Delete boarding ticket"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                            {booking.status === 'Pending' ? (
                              <button
                                onClick={() => handleOpenPay(booking)}
                                className="flex-1 sm:w-full bg-primary-600 hover:bg-primary-500 text-white font-extrabold text-[10px] py-1.5 px-3 rounded-lg shadow transition-all active:scale-[0.98] order-1 sm:order-2"
                              >
                                Checkout
                              </button>
                            ) : (
                              <div className="flex items-center gap-1 text-[9px] font-extrabold text-emerald-500 uppercase tracking-widest order-1 sm:order-2 select-none">
                                <ShieldCheck className="h-3.5 w-3.5" />
                                <span>Verified</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  }

                  // Render Cab Voucher style card
                  if (booking.type === 'Cab') {
                    return (
                      <div key={booking.id} className="glass-panel hover:shadow-xl transition-all duration-300 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl overflow-hidden flex flex-col sm:flex-row h-fit font-mono relative">
                        {/* Cab voucher body */}
                        <div className="flex-1 p-5 space-y-4">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <span className="p-1.5 bg-amber-500/10 rounded-lg text-amber-650 dark:text-amber-400"><Car className="h-4 w-4" /></span>
                              <span className="font-bold text-xs uppercase tracking-widest text-slate-400">CAB TRANSFER</span>
                            </div>
                            <span className={`text-[9px] uppercase tracking-widest px-2 py-0.5 rounded border ${getStatusBadge(booking.status)}`}>
                              {booking.status}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-lg font-black text-slate-900 dark:text-white leading-tight uppercase">{booking.provider}</h4>
                            {info.licensePlate && (
                              <span className="text-[9px] text-slate-400 font-bold block mt-1 uppercase tracking-wide">VEHICLE PLATE: {info.licensePlate}</span>
                            )}
                          </div>

                          {/* Details Row */}
                          <div className="grid grid-cols-3 gap-2.5 text-[10px] border-t border-slate-100 dark:border-slate-800/80 pt-4">
                            <div className="col-span-2">
                              <span className="text-slate-400 block font-bold">PICKUP ADDRESS</span>
                              <span className="font-extrabold text-slate-800 dark:text-slate-200 block truncate uppercase">{info.pickupLocation || 'N/A'}</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block font-bold">PICKUP TIME</span>
                              <span className="font-extrabold text-primary-500 block">{info.pickupTime || booking.date}</span>
                            </div>
                            <div className="col-span-2">
                              <span className="text-slate-400 block font-bold">DROP-OFF ADDRESS</span>
                              <span className="font-extrabold text-slate-800 dark:text-slate-200 block truncate uppercase">{info.dropoffLocation || 'N/A'}</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block font-bold">DRIVER</span>
                              <span className="font-extrabold text-slate-800 dark:text-slate-200 block uppercase truncate">{info.driverName || 'ASSIGNED'}</span>
                            </div>
                            {booking.confirmation_number && (
                              <div className="col-span-3">
                                <span className="text-slate-400 block font-bold">CAB BOOKING ID</span>
                                <span className="font-mono text-[9px] text-emerald-500 block truncate">{booking.confirmation_number}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Strikethrough Tear-off tab separator line */}
                        <div className="hidden sm:flex flex-col items-center justify-between py-2 shrink-0">
                          <div className="w-4 h-4 bg-slate-50 dark:bg-[#0a0f24] rounded-full -mt-4 border-b border-slate-200 dark:border-slate-800"></div>
                          <div className="w-0.5 h-full border-r border-dashed border-slate-200 dark:border-slate-800"></div>
                          <div className="w-4 h-4 bg-slate-50 dark:bg-[#0a0f24] rounded-full -mb-4 border-t border-slate-200 dark:border-slate-800"></div>
                        </div>

                        {/* Card Tear-off Stub */}
                        <div className="w-full sm:w-40 p-5 bg-slate-100/40 dark:bg-slate-950/20 border-t sm:border-t-0 sm:border-l border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between items-center sm:text-center shrink-0">
                          <div className="w-full text-left sm:text-center">
                            <span className="text-[8px] text-slate-400 font-bold block">FARE CHARGE</span>
                            <span className="text-lg font-black text-slate-900 dark:text-white block mt-1">${booking.price.toFixed(2)}</span>
                            <span className="text-[7px] text-slate-400 font-semibold block mt-0.5">DATE: {booking.date}</span>
                          </div>
                          
                          <div className="w-full flex sm:flex-col gap-2 justify-between items-center mt-4">
                            <button
                              onClick={() => handleDeleteBooking(booking.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors order-2 sm:order-1"
                              title="Delete cab voucher"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                            {booking.status === 'Pending' ? (
                              <button
                                onClick={() => handleOpenPay(booking)}
                                className="flex-1 sm:w-full bg-primary-600 hover:bg-primary-500 text-white font-extrabold text-[10px] py-1.5 px-3 rounded-lg shadow transition-all active:scale-[0.98] order-1 sm:order-2"
                              >
                                Checkout
                              </button>
                            ) : (
                              <div className="flex items-center gap-1 text-[9px] font-extrabold text-emerald-500 uppercase tracking-widest order-1 sm:order-2 select-none">
                                <ShieldCheck className="h-3.5 w-3.5" />
                                <span>Verified</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  }

                  // Render Hotel Voucher style card
                  if (booking.type === 'Hotel') {
                    return (
                      <div key={booking.id} className="glass-panel hover:shadow-xl transition-all duration-300 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl overflow-hidden flex flex-col sm:flex-row h-fit font-mono relative">
                        {/* Hotel details body */}
                        <div className="flex-1 p-5 space-y-4">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <span className="p-1.5 bg-primary-600/10 rounded-lg text-primary-500"><Building className="h-4 w-4" /></span>
                              <span className="font-bold text-xs uppercase tracking-widest text-slate-400">{info.roomType || 'ROOM'}</span>
                            </div>
                            <span className={`text-[9px] uppercase tracking-widest px-2 py-0.5 rounded border ${getStatusBadge(booking.status)}`}>
                              {booking.status}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-lg font-black text-slate-900 dark:text-white leading-tight uppercase">{booking.provider}</h4>
                            {info.hotelAddress && (
                              <span className="text-[9px] text-slate-400 font-bold block mt-1 uppercase tracking-wide truncate">{info.hotelAddress}</span>
                            )}
                          </div>

                          {/* Details Row */}
                          <div className="grid grid-cols-3 gap-2.5 text-[10px] border-t border-slate-100 dark:border-slate-800/80 pt-4">
                            <div>
                              <span className="text-slate-400 block font-bold">CHECK-IN</span>
                              <span className="font-extrabold text-slate-800 dark:text-slate-200 block">{info.checkInDate || booking.date}</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block font-bold">CHECK-OUT</span>
                              <span className="font-extrabold text-slate-800 dark:text-slate-200 block">{info.checkOutDate || 'N/A'}</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block font-bold">GUESTS</span>
                              <span className="font-extrabold text-primary-500 block">{info.guestsCount || '2'} ADULTS</span>
                            </div>
                            {info.amenities && (
                              <div className="col-span-3">
                                <span className="text-slate-400 block font-bold">INCLUDED AMENITIES</span>
                                <span className="font-bold text-slate-700 dark:text-slate-300 block uppercase text-[9px] tracking-wide truncate mt-0.5">{info.amenities}</span>
                              </div>
                            )}
                            {booking.confirmation_number && (
                              <div className="col-span-3">
                                <span className="text-slate-400 block font-bold">HOTEL RESERVATION ID</span>
                                <span className="font-mono text-[9px] text-emerald-500 block truncate">{booking.confirmation_number}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Strikethrough Tear-off tab separator line */}
                        <div className="hidden sm:flex flex-col items-center justify-between py-2 shrink-0">
                          <div className="w-4 h-4 bg-slate-50 dark:bg-[#0a0f24] rounded-full -mt-4 border-b border-slate-200 dark:border-slate-800"></div>
                          <div className="w-0.5 h-full border-r border-dashed border-slate-200 dark:border-slate-800"></div>
                          <div className="w-4 h-4 bg-slate-50 dark:bg-[#0a0f24] rounded-full -mb-4 border-t border-slate-200 dark:border-slate-800"></div>
                        </div>

                        {/* Card Tear-off Stub */}
                        <div className="w-full sm:w-40 p-5 bg-slate-100/40 dark:bg-slate-950/20 border-t sm:border-t-0 sm:border-l border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between items-center sm:text-center shrink-0">
                          <div className="w-full text-left sm:text-center">
                            <span className="text-[8px] text-slate-400 font-bold block">ACCOM BILL</span>
                            <span className="text-lg font-black text-slate-900 dark:text-white block mt-1">${booking.price.toFixed(2)}</span>
                            <span className="text-[7px] text-slate-400 font-semibold block mt-0.5">EST DATE: {booking.date}</span>
                          </div>
                          
                          <div className="w-full flex sm:flex-col gap-2 justify-between items-center mt-4">
                            <button
                              onClick={() => handleDeleteBooking(booking.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors order-2 sm:order-1"
                              title="Delete accommodation voucher"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                            {booking.status === 'Pending' ? (
                              <button
                                onClick={() => handleOpenPay(booking)}
                                className="flex-1 sm:w-full bg-primary-600 hover:bg-primary-500 text-white font-extrabold text-[10px] py-1.5 px-3 rounded-lg shadow transition-all active:scale-[0.98] order-1 sm:order-2"
                              >
                                Checkout
                              </button>
                            ) : (
                              <div className="flex items-center gap-1 text-[9px] font-extrabold text-emerald-500 uppercase tracking-widest order-1 sm:order-2 select-none">
                                <ShieldCheck className="h-3.5 w-3.5" />
                                <span>Verified</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  }

                  // Fallback for Generic logs
                  return (
                    <div key={booking.id} className="glass-panel hover:shadow-xl transition-all duration-300 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl overflow-hidden flex flex-col sm:flex-row h-fit font-mono relative">
                      <div className="flex-1 p-5 space-y-4">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className="p-1.5 bg-primary-600/10 rounded-lg text-primary-500">{booking.type === 'Activity' ? <Landmark className="h-4 w-4" /> : <Car className="h-4 w-4" />}</span>
                            <span className="font-bold text-xs uppercase tracking-widest text-slate-400">{booking.type}</span>
                          </div>
                          <span className={`text-[9px] uppercase tracking-widest px-2 py-0.5 rounded border ${getStatusBadge(booking.status)}`}>
                            {booking.status}
                          </span>
                        </div>

                        <div>
                          <h4 className="text-base font-black text-slate-900 dark:text-white leading-tight uppercase">{booking.provider}</h4>
                          <span className="text-[9px] text-slate-400 font-semibold block mt-1 uppercase tracking-wide truncate">{info.note || 'No specific descriptions entered.'}</span>
                        </div>
                      </div>

                      <div className="hidden sm:flex flex-col items-center justify-between py-2 shrink-0">
                        <div className="w-4 h-4 bg-slate-50 dark:bg-[#0a0f24] rounded-full -mt-4 border-b border-slate-200 dark:border-slate-800"></div>
                        <div className="w-0.5 h-full border-r border-dashed border-slate-200 dark:border-slate-800"></div>
                        <div className="w-4 h-4 bg-slate-50 dark:bg-[#0a0f24] rounded-full -mb-4 border-t border-slate-200 dark:border-slate-800"></div>
                      </div>

                      <div className="w-full sm:w-40 p-5 bg-slate-100/40 dark:bg-slate-950/20 border-t sm:border-t-0 sm:border-l border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between items-center sm:text-center shrink-0">
                        <div className="w-full text-left sm:text-center">
                          <span className="text-[8px] text-slate-400 font-bold block">CHARGES</span>
                          <span className="text-lg font-black text-slate-900 dark:text-white block mt-1">${booking.price.toFixed(2)}</span>
                          <span className="text-[7px] text-slate-400 font-semibold block mt-0.5">DATE: {booking.date}</span>
                        </div>

                        <div className="w-full flex sm:flex-col gap-2 justify-between items-center mt-4">
                          <button
                            onClick={() => handleDeleteBooking(booking.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors order-2 sm:order-1"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                          {booking.status === 'Pending' ? (
                            <button
                              onClick={() => handleOpenPay(booking)}
                              className="flex-1 sm:w-full bg-primary-600 hover:bg-primary-500 text-white font-extrabold text-[10px] py-1.5 px-3 rounded-lg shadow transition-all active:scale-[0.98] order-1 sm:order-2"
                            >
                              Checkout
                            </button>
                          ) : (
                            <div className="flex items-center gap-1 text-[9px] font-extrabold text-emerald-500 uppercase tracking-widest order-1 sm:order-2 select-none">
                              <ShieldCheck className="h-3.5 w-3.5" />
                              <span>Verified</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Booking Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
          <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-slate-955 dark:text-white mb-6 font-display">Add Reservation Log</h3>
            
            {formError && (
              <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex gap-2 items-center">
                <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleAddBooking} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Booking Category</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full glass-input bg-white dark:bg-slate-950 text-slate-800 dark:text-white font-semibold"
                  >
                    {bookingTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Booking Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full glass-input bg-white dark:bg-slate-950 text-slate-800 dark:text-white font-semibold"
                  >
                    <option value="Pending">Pending payment</option>
                    <option value="Confirmed">Prepaid / Confirmed</option>
                  </select>
                </div>
              </div>

              {/* Vendor Provider Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                  {type === 'Flight' ? 'Airline Name' : type === 'Hotel' ? 'Hotel Name' : 'Provider / Vendor Name'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={type === 'Flight' ? 'e.g. Air France, United Airlines' : type === 'Hotel' ? 'e.g. Hilton Paris Opera' : 'e.g. Hertz Car Rental'}
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="w-full glass-input text-xs"
                />
              </div>

              {/* Flight Specific Fields */}
              {type === 'Flight' && (
                <div className="space-y-4 border-t border-b border-slate-100 dark:border-slate-800/80 py-4 my-2">
                  <span className="text-[10px] font-bold text-primary-500 uppercase tracking-widest block">Flight Route Properties</span>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Flight Number</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. AF022"
                        value={flightNumber}
                        onChange={(e) => setFlightNumber(e.target.value)}
                        className="w-full glass-input text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Cabin Class</label>
                      <select
                        value={cabinClass}
                        onChange={(e) => setCabinClass(e.target.value)}
                        className="w-full glass-input bg-white dark:bg-slate-950 text-xs font-semibold"
                      >
                        <option value="Economy">Economy</option>
                        <option value="Premium Economy">Premium Economy</option>
                        <option value="Business">Business</option>
                        <option value="First Class">First Class</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Departure Airport (Code)</label>
                      <input
                        type="text"
                        required
                        maxLength="3"
                        placeholder="e.g. CDG"
                        value={depAirport}
                        onChange={(e) => setDepAirport(e.target.value)}
                        className="w-full glass-input text-xs uppercase"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Arrival Airport (Code)</label>
                      <input
                        type="text"
                        required
                        maxLength="3"
                        placeholder="e.g. JFK"
                        value={arrAirport}
                        onChange={(e) => setArrAirport(e.target.value)}
                        className="w-full glass-input text-xs uppercase"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Departure Time</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 10:15 AM"
                        value={depTime}
                        onChange={(e) => setDepTime(e.target.value)}
                        className="w-full glass-input text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Seat Number</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 14A"
                        value={seatNumber}
                        onChange={(e) => setSeatNumber(e.target.value)}
                        className="w-full glass-input text-xs uppercase"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Hotel Specific Fields */}
              {type === 'Hotel' && (
                <div className="space-y-4 border-t border-b border-slate-100 dark:border-slate-800/80 py-4 my-2">
                  <span className="text-[10px] font-bold text-primary-500 uppercase tracking-widest block">Stay Properties</span>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Room Category</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Deluxe Suite"
                        value={roomType}
                        onChange={(e) => setRoomType(e.target.value)}
                        className="w-full glass-input text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Guests Count</label>
                      <input
                        type="number"
                        required
                        min="1"
                        placeholder="2"
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(e.target.value)}
                        className="w-full glass-input text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Check-In Date</label>
                      <input
                        type="date"
                        required
                        value={checkInDate}
                        onChange={(e) => setCheckInDate(e.target.value)}
                        className="w-full glass-input text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Check-Out Date</label>
                      <input
                        type="date"
                        required
                        value={checkOutDate}
                        onChange={(e) => setCheckOutDate(e.target.value)}
                        className="w-full glass-input text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Included Amenities</label>
                    <input
                      type="text"
                      placeholder="e.g. Spa, Breakfast, Free WiFi"
                      value={amenities}
                      onChange={(e) => setAmenities(e.target.value)}
                      className="w-full glass-input text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Hotel Address</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 12 Rue de la Paix, Paris"
                      value={hotelAddress}
                      onChange={(e) => setHotelAddress(e.target.value)}
                      className="w-full glass-input text-xs"
                    />
                  </div>
                </div>
              )}

              {/* Cab Specific Fields */}
              {type === 'Cab' && (
                <div className="space-y-4 border-t border-b border-slate-100 dark:border-slate-800/80 py-4 my-2">
                  <span className="text-[10px] font-bold text-primary-500 uppercase tracking-widest block">Cab Details</span>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Pickup Location</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Narita Airport Terminal 1"
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="w-full glass-input text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Drop-off Location</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Hilton Tokyo Hotel"
                        value={dropoffLocation}
                        onChange={(e) => setDropoffLocation(e.target.value)}
                        className="w-full glass-input text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Driver Name / Company</label>
                      <input
                        type="text"
                        placeholder="e.g. John Doe (Tokyo Cab)"
                        value={driverName}
                        onChange={(e) => setDriverName(e.target.value)}
                        className="w-full glass-input text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">License Plate</label>
                      <input
                        type="text"
                        placeholder="e.g. 品川 300 あ 12-34"
                        value={licensePlate}
                        onChange={(e) => setLicensePlate(e.target.value)}
                        className="w-full glass-input text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Pickup Time</label>
                    <input
                      type="text"
                      placeholder="e.g. 14:30 PM (Flight AF022 Arrival)"
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="w-full glass-input text-xs"
                    />
                  </div>
                </div>
              )}

              {/* Generic Fallback Details Field */}
              {type !== 'Flight' && type !== 'Hotel' && type !== 'Cab' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Description / Note</label>
                  <input
                    type="text"
                    placeholder="e.g. Hertz booking info, train details"
                    value={genericDetails}
                    onChange={(e) => setGenericDetails(e.target.value)}
                    className="w-full glass-input text-xs"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Booking Date</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full glass-input text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Total Fare Price ($ USD)</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full glass-input text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/85 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 glass-button-secondary py-3 text-sm font-semibold border-slate-200 dark:border-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formLoading}
                  className="flex-1 glass-button py-3 text-sm font-semibold flex justify-center items-center"
                >
                  {formLoading ? (
                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    'Register Booking'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2-Step Checkout Simulated Modal with WhatsApp OTP */}
      {showPayModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
          <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative space-y-5">
            
            {/* Step Headers */}
            <div className="text-center space-y-1">
              <h3 className="text-xl font-bold text-slate-955 dark:text-white font-display">Simulated Booking Checkout</h3>
              <div className="flex justify-center items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <span className={checkoutStep === 1 ? 'text-primary-500 font-extrabold' : ''}>1. WhatsApp Verify</span>
                <ArrowRight className="h-3 w-3" />
                <span className={checkoutStep === 2 ? 'text-primary-500 font-extrabold' : ''}>2. Credit Card</span>
              </div>
            </div>

            {/* Step 1: WhatsApp Verification */}
            {checkoutStep === 1 && (
              <div className="space-y-4">
                <div className="bg-emerald-600/5 border border-emerald-500/20 rounded-xl p-4 flex items-center gap-3.5 text-emerald-500">
                  <Smartphone className="h-7 w-7 shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 block">WhatsApp OTP Security</span>
                    <p className="text-[11px] font-semibold leading-relaxed text-slate-500 dark:text-slate-400">
                      Authorise this charge by entering the OTP sent directly to your phone.
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">WhatsApp Linked Number</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="e.g. +1 (555) 123-4567"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="flex-1 glass-input text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleSendWhatsappOtp}
                        disabled={otpLoading}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 rounded-xl shadow-md transition-colors flex items-center gap-1 shrink-0"
                      >
                        {otpLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Send OTP'}
                      </button>
                    </div>
                  </div>

                  {generatedOtp && (
                    <form onSubmit={handleVerifyOtp} className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800/80 animate-scale-in">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Enter 4-Digit Verification Code</label>
                        <input
                          type="text"
                          maxLength="4"
                          required
                          placeholder="••••"
                          value={enteredOtp}
                          onChange={(e) => setEnteredOtp(e.target.value.replace(/\D/g, ''))}
                          className="w-full glass-input text-center text-lg font-black tracking-widest"
                        />
                      </div>

                      {otpError && (
                        <span className="text-[10px] font-semibold text-rose-500 block text-center">{otpError}</span>
                      )}

                      <button
                        type="submit"
                        className="w-full bg-primary-600 hover:bg-primary-500 text-white font-extrabold text-xs py-2.5 rounded-xl shadow transition-all active:scale-[0.98]"
                      >
                        Verify & Continue
                      </button>
                    </form>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowPayModal(false)}
                  className="w-full glass-button-secondary py-2.5 text-xs font-bold border-slate-200 dark:border-slate-800"
                >
                  Cancel Checkout
                </button>
              </div>
            )}

            {/* Step 2: Credit Card authorization */}
            {checkoutStep === 2 && (
              <form onSubmit={handleProcessPayment} className="space-y-4">
                {payError && (
                  <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-500 text-[10px] font-bold rounded-lg flex items-center gap-1">
                    <AlertCircle className="h-4 w-4" />
                    <span>{payError}</span>
                  </div>
                )}

                {/* Card Graphic */}
                <div className="w-full aspect-[1.6/1] bg-gradient-to-tr from-primary-800 via-primary-600 to-indigo-700 rounded-xl p-5 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden font-mono border border-white/10 glow-primary select-none">
                  <div className="absolute inset-0 bg-cover bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none"></div>
                  
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-semibold tracking-widest text-primary-200">WANDERLUST PAY</span>
                    <div className="w-8 h-8 rounded bg-amber-400/80 border border-amber-500/20 shadow-inner flex items-center justify-center">
                      <div className="w-6 h-5 border border-slate-950/20 rounded-sm"></div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="text-lg tracking-widest font-black leading-none drop-shadow-md">
                      {cardNumber ? cardNumber.replace(/(\d{4})/g, '$1 ').trim() : '•••• •••• •••• ••••'}
                    </div>

                    <div className="flex justify-between items-end text-[10px]">
                      <div>
                        <span className="text-[7px] text-primary-200 uppercase tracking-widest block mb-0.5">Cardholder</span>
                        <span className="font-bold tracking-wider uppercase block truncate max-w-[150px]">{cardName || 'YOUR FULL NAME'}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[7px] text-primary-200 uppercase tracking-widest block mb-0.5">Expires</span>
                        <span className="font-bold tracking-wider block">{cardExpiry || 'MM/YY'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cashback Promotion Selector */}
                <div className="space-y-1.5 border border-primary-500/20 dark:border-primary-500/25 bg-primary-500/5 p-3.5 rounded-xl">
                  <label className="block text-[10px] font-bold text-primary-600 dark:text-primary-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    <span>Choose Cashback Promotion</span>
                  </label>
                  <select
                    value={promoType}
                    onChange={(e) => setPromoType(e.target.value)}
                    className="w-full glass-input text-xs font-semibold py-1.5 bg-white dark:bg-slate-950 text-slate-800 dark:text-white"
                  >
                    <option value="5% Wallet">5% Cash Wallet Credit</option>
                    <option value="10% Points">10% Travel Rewards Points</option>
                    <option value="None">No Promotion</option>
                  </select>
                  
                  {promoType !== 'None' && selectedBooking && (
                    <div className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-1 animate-fade-in">
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>
                        Estimated Reward: {promoType === '5% Wallet' 
                          ? `$${(selectedBooking.price * 0.05).toFixed(2)} Wallet Credit` 
                          : `${(selectedBooking.price * 0.10).toFixed(0)} Travel Points`
                        }
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Cardholder Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Mercer"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full glass-input text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Card Number</label>
                    <input
                      type="text"
                      required
                      maxLength="16"
                      placeholder="4000 1234 5678 9010"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                      className="w-full glass-input text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Expiry Date</label>
                      <input
                        type="text"
                        required
                        maxLength="5"
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full glass-input text-xs text-center"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">CVV / CVC</label>
                      <input
                        type="password"
                        required
                        maxLength="3"
                        placeholder="•••"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        className="w-full glass-input text-xs text-center"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 mt-6">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep(1)}
                    className="flex-1 glass-button-secondary py-2.5 text-xs font-bold border-slate-200 dark:border-slate-800"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={payLoading}
                    className="flex-1 glass-button py-2.5 text-xs font-bold flex justify-center items-center"
                  >
                    {payLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      `Pay $${selectedBooking?.price.toFixed(2)}`
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Success Screen */}
            {checkoutStep === 3 && (
              <div className="py-8 text-center space-y-4 animate-scale-in">
                <div className="h-16 w-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                  <Check className="h-8 w-8 animate-pulse" />
                </div>
                <h4 className="text-lg font-bold text-slate-950 dark:text-white">Payment Authorized!</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-[280px] mx-auto leading-relaxed">
                  WhatsApp verification OTP matched. Booking confirmed and registered in the Budget Expense database.
                </p>

                {/* Cashback Reward animation block */}
                {promoType !== 'None' && selectedBooking && (
                  <div className="mt-4 p-3.5 bg-amber-500/10 border border-amber-500/20 rounded-xl animate-bounce max-w-[280px] mx-auto space-y-1.5 select-none">
                    <div className="flex justify-center items-center gap-1 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
                      <Gift className="h-4 w-4 text-amber-500 animate-pulse" />
                      <span>Cashback Credited!</span>
                    </div>
                    <p className="text-[10px] font-semibold text-slate-700 dark:text-slate-300 leading-normal">
                      Successfully earned{' '}
                      <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">
                        {promoType === '5% Wallet'
                          ? `$${(selectedBooking.price * 0.05).toFixed(2)} Wallet Credit`
                          : `${(selectedBooking.price * 0.10).toFixed(0)} Travel Points`}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
