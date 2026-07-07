import React, { useState } from 'react';
import AppContext from '../context/AppContext';
import { CreditCard, Smartphone, ShieldCheck, Landmark, CheckCircle, Printer, X, RefreshCw, Bus, ShieldAlert, QrCode } from 'lucide-react';

const localStops = [
  "Gandhi Chowk",
  "Nayakanagar",
  "Rotary Nagar",
  "Wyra Road",
  "Khammam Bus Stand",
  "Saraswathi Nagar"
];

const nonLocalStops = [
  "Wyra Town",
  "Tallada",
  "Kusumanchi",
  "Yellandu",
  "Bonakal",
  "Madhira"
];

const getAmountInWords = (num) => {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  
  if (num === 0) return 'Zero';
  
  const convert = (n) => {
    if (n < 20) return ones[n];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + ones[n % 10] : '');
    if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 !== 0 ? ' and ' + convert(n % 100) : '');
    if (n < 100000) return convert(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 !== 0 ? ' ' + convert(n % 1000) : '');
    return n.toString();
  };
  
  return convert(num) + ' Rupees Only';
};

export default function Fees() {
  const { user, fees, setFees, transactions, setTransactions, busPass, setBusPass } = AppContext.useAppContext();
  
  const [showPayModal, setShowPayModal] = useState(false);
  const [step, setStep] = useState('form'); // 'form', 'mode', 'details', 'processing', 'receipt'
  const [selectedFee, setSelectedFee] = useState('');
  const [payAmount, setPayAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState(''); // 'card', 'upi', 'netbanking'
  
  const [tempBusConfig, setTempBusConfig] = useState({
    stopCategory: 'local',
    stopName: 'Gandhi Chowk',
    durationMonths: 7,
    issueDate: new Date().toISOString().split('T')[0]
  });
  
  // Payment Details States
  const [cardNo, setCardNo] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [showQrCode, setShowQrCode] = useState(false);
  
  const [latestTxn, setLatestTxn] = useState(null);

  const totalDue = Object.values(fees).reduce((sum, item) => sum + item.due, 0);

  const resetPaymentStates = () => {
    setStep('form');
    setSelectedFee('');
    setPayAmount('');
    setPaymentMode('');
    setCardNo('');
    setCardHolder('');
    setCardExpiry('');
    setCardCvv('');
    setUpiId('');
    setSelectedBank('');
    setShowQrCode(false);
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step === 'form') {
      if (!selectedFee || !payAmount) return;
      const amount = parseFloat(payAmount);
      if (amount <= 0) {
        alert("Please enter a valid amount!");
        return;
      }
      if (selectedFee !== 'bus' && amount > fees[selectedFee].due) {
        alert("Amount exceeds outstanding balance!");
        return;
      }
      setStep('mode');
    } else if (step === 'mode') {
      if (!paymentMode) {
        alert("Please select a payment mode!");
        return;
      }
      setStep('details');
    }
  };

  const handlePaySubmit = (e) => {
    e.preventDefault();
    
    // Simulate transaction processing
    setStep('processing');
    
    setTimeout(() => {
      const txnId = "TXN" + Math.floor(10000000 + Math.random() * 90000000);
      const receiptNo = "REC-2026-" + Math.floor(10000 + Math.random() * 90000);
      const today = new Date();
      const dateString = today.toISOString().split('T')[0];
      const timeString = today.toTimeString().split(' ')[0];
      
      const amountPaid = parseFloat(payAmount);
      const feeLabel = selectedFee === 'bus' ? "Bus Transport Fee" : selectedFee.charAt(0).toUpperCase() + selectedFee.slice(1) + " Fee";
      
      let methodLabel = "";
      if (paymentMode === 'card') methodLabel = "Card ending in " + cardNo.slice(-4);
      else if (paymentMode === 'upi') methodLabel = showQrCode ? "UPI (QR Code Scanner)" : `UPI (${upiId})`;
      else methodLabel = "Net Banking (" + selectedBank + ")";
      
      // Update global context fees state
      if (selectedFee === 'bus') {
        setBusPass(prev => ({
          ...prev,
          isPaid: true,
          amountPaid: amountPaid,
          stopCategory: tempBusConfig.stopCategory,
          stopName: tempBusConfig.stopName,
          durationMonths: tempBusConfig.durationMonths,
          issueDate: tempBusConfig.issueDate
        }));
      } else {
        setFees(prev => {
          const updated = { ...prev };
          updated[selectedFee] = {
            ...updated[selectedFee],
            paid: updated[selectedFee].paid + amountPaid,
            due: updated[selectedFee].due - amountPaid
          };
          return updated;
        });
      }

      // Add to global transactions list
      const newTxn = {
        id: txnId,
        receiptNo: receiptNo,
        date: dateString,
        time: timeString,
        type: feeLabel,
        amount: amountPaid,
        method: methodLabel,
        status: "Success"
      };

      setTransactions(prev => [newTxn, ...prev]);
      setLatestTxn(newTxn);
      setStep('receipt');
    }, 1500);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleOpenPay = (feeKey = '', amount = '') => {
    resetPaymentStates();
    if (feeKey) {
      setSelectedFee(feeKey);
      if (feeKey === 'bus') {
        setPayAmount(amount.toString());
        setStep('mode'); // Skip configuration form
      } else {
        setPayAmount(fees[feeKey].due.toString());
      }
    }
    setShowPayModal(true);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Top Banner */}
      <div className="glass-card no-print" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', alignItems: 'center' }}>
        <div>
          <h1>Fee Dashboard</h1>
          <p>Track your student accounts, transaction histories, and make secure online payments.</p>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, var(--danger-color), #b91c1c)',
          color: 'white',
          padding: '24px',
          borderRadius: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: 'var(--glass-shadow)'
        }}>
          <div>
            <div style={{ fontSize: '0.85rem', textTransform: 'uppercase', opacity: 0.9 }}>Total Outstanding Dues</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>₹{totalDue.toLocaleString()}</div>
          </div>
          {totalDue > 0 && (
            <button className="btn" style={{ backgroundColor: 'white', color: '#b91c1c' }} onClick={() => handleOpenPay()}>
              Pay Online
            </button>
          )}
        </div>
      </div>

      <div className="no-print" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px', alignItems: 'start' }}>
        {/* Fee Categories */}
        <div className="glass-card">
          <h2>Fee Structure Breakup</h2>
          <div style={{ display: 'grid', gap: '16px', marginTop: '16px' }}>
            {Object.entries(fees).map(([key, value]) => (
              <div key={key} style={{ padding: '16px', background: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <h3 style={{ margin: 0, textTransform: 'capitalize' }}>{key} Fee</h3>
                  <span style={{ fontWeight: 'bold', color: value.due > 0 ? 'var(--danger-color)' : 'var(--success-color)' }}>
                    {value.due > 0 ? `Due: ₹${value.due.toLocaleString()}` : 'Cleared'}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <span>Total: ₹{value.total.toLocaleString()}</span>
                  <span>Paid: ₹{value.paid.toLocaleString()}</span>
                </div>
                {/* Progress Bar */}
                <div style={{ width: '100%', height: '8px', background: 'var(--surface-border)', borderRadius: '4px', marginTop: '12px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${(value.paid / value.total) * 100}%`,
                    height: '100%',
                    backgroundColor: value.due > 0 ? 'var(--accent-color)' : 'var(--success-color)',
                    transition: 'width 0.4s ease'
                  }}></div>
                </div>
                {value.due > 0 && (
                  <button className="btn btn-primary" style={{ marginTop: '12px', padding: '6px 12px', fontSize: '0.85rem' }} onClick={() => handleOpenPay(key)}>
                    Pay Due
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Transaction History */}
        <div className="glass-card">
          <h2>Recent Transactions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
            {transactions.map((txn, idx) => (
              <div key={idx} style={{ padding: '12px', background: 'var(--bg-color)', borderRadius: '8px', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '500' }}>
                  <span>{txn.type}</span>
                  <span style={{ color: 'var(--success-color)' }}>+₹{txn.amount.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  <span>{txn.date} | {txn.method}</span>
                  <span>ID: {txn.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bus Transport & E-Pass Module */}
      <div className="glass-card no-print" style={{ marginTop: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <Bus size={32} color="var(--accent-color)" />
          <div>
            <h2 style={{ margin: 0 }}>College Bus Transport & Digital E-Pass</h2>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Configure route, check pricing in different formats, pay online, and generate/view your academic bus pass.
            </p>
          </div>
        </div>

        {!busPass.isPaid ? (
          /* SECTION 1: PASS CONFIGURATION AND PAYMENT */
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px', alignItems: 'start' }}>
            {/* Left Column: Form Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ margin: 0, borderBottom: '1px solid var(--surface-border)', paddingBottom: '8px' }}>Select Route & Validity Details</h3>
              
              {/* Category */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Bus Stop Type</label>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button
                    type="button"
                    className="btn"
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      background: tempBusConfig.stopCategory === 'local' ? 'var(--accent-color)' : 'var(--bg-color)',
                      color: tempBusConfig.stopCategory === 'local' ? 'white' : 'var(--text-primary)',
                      border: '1px solid var(--surface-border)'
                    }}
                    onClick={() => setTempBusConfig(prev => ({
                      ...prev,
                      stopCategory: 'local',
                      stopName: localStops[0]
                    }))}
                  >
                    Local Stop (Within Khammam)
                  </button>
                  <button
                    type="button"
                    className="btn"
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      background: tempBusConfig.stopCategory === 'non-local' ? 'var(--accent-color)' : 'var(--bg-color)',
                      color: tempBusConfig.stopCategory === 'non-local' ? 'white' : 'var(--text-primary)',
                      border: '1px solid var(--surface-border)'
                    }}
                    onClick={() => setTempBusConfig(prev => ({
                      ...prev,
                      stopCategory: 'non-local',
                      stopName: nonLocalStops[0]
                    }))}
                  >
                    Non-Local Stop (Suburbs)
                  </button>
                </div>
              </div>

              {/* Bus Stop Select */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Select Bus Stop</label>
                <select
                  className="form-input"
                  value={tempBusConfig.stopName}
                  onChange={(e) => setTempBusConfig(prev => ({ ...prev, stopName: e.target.value }))}
                >
                  {(tempBusConfig.stopCategory === 'local' ? localStops : nonLocalStops).map((stop, idx) => (
                    <option key={idx} value={stop}>{stop}</option>
                  ))}
                </select>
              </div>

              {/* Validation Period */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Validation Period Limit</span>
                  <span style={{ fontWeight: 'bold', color: 'var(--accent-color)' }}>{tempBusConfig.durationMonths} Months</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="7"
                  value={tempBusConfig.durationMonths}
                  onChange={(e) => setTempBusConfig(prev => ({ ...prev, durationMonths: parseInt(e.target.value) }))}
                  style={{ width: '100%', height: '6px', background: 'var(--surface-border)', borderRadius: '3px', outline: 'none' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  <span>1 Month</span>
                  <span>7 Months (Max Limit)</span>
                </div>
              </div>

              {/* Issue Date Simulator */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Issue Date (Testing Simulator)</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Set past date to test validation expiration</span>
                </label>
                <input
                  type="date"
                  className="form-input"
                  value={tempBusConfig.issueDate}
                  onChange={(e) => setTempBusConfig(prev => ({ ...prev, issueDate: e.target.value }))}
                />
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                  <button
                    type="button"
                    className="btn"
                    style={{ fontSize: '0.75rem', padding: '4px 8px', background: 'var(--bg-color)', border: '1px solid var(--surface-border)', color: 'var(--text-secondary)' }}
                    onClick={() => setTempBusConfig(prev => ({
                      ...prev,
                      issueDate: new Date().toISOString().split('T')[0]
                    }))}
                  >
                    Set to Today
                  </button>
                  <button
                    type="button"
                    className="btn"
                    style={{ fontSize: '0.75rem', padding: '4px 8px', background: 'var(--bg-color)', border: '1px solid var(--surface-border)', color: 'var(--text-secondary)' }}
                    onClick={() => {
                      const d = new Date();
                      d.setMonth(d.getMonth() - 8);
                      setTempBusConfig(prev => ({
                        ...prev,
                        issueDate: d.toISOString().split('T')[0]
                      }));
                    }}
                  >
                    Set to 8 Months Ago (Forces Expiry)
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Fee Formats Panel */}
            <div style={{ background: 'var(--bg-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
              <h3 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', borderBottom: '1px solid var(--surface-border)', paddingBottom: '8px' }}>
                Fare Pricing Formats
              </h3>
              
              {/* Calculations */}
              {(() => {
                const monthlyRate = tempBusConfig.stopCategory === 'local' ? 2000 : 3000;
                const calcFee = monthlyRate * tempBusConfig.durationMonths;
                const usdRate = (calcFee / 83.5).toFixed(2);
                
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {/* Format 1: Selected Duration Cost */}
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Format A: Selected Duration Fee ({tempBusConfig.durationMonths} Months)</div>
                      <div style={{ fontSize: '1.75rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>₹{calcFee.toLocaleString()}</div>
                    </div>

                    {/* Format 2: USD Conversion */}
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Format B: International USD Conversion</div>
                      <div style={{ fontSize: '1.2rem', fontWeight: '600' }}>${usdRate} USD <span style={{ fontSize: '0.8rem', fontWeight: 'normal', color: 'var(--text-secondary)' }}>(@ ₹83.50/$1)</span></div>
                    </div>

                    {/* Format 3: Amount In Words */}
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Format C: Amount in Words</div>
                      <div style={{ fontSize: '0.9rem', fontWeight: '500', fontStyle: 'italic' }}>{getAmountInWords(calcFee)}</div>
                    </div>

                    {/* Format 4: Breakdowns Table */}
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '6px' }}>Format D: Comparative Breakdowns</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.85rem' }}>
                        <div style={{ padding: '6px', background: 'var(--surface-color)', borderRadius: '6px' }}>
                          <span style={{ color: 'var(--text-secondary)' }}>Monthly Rate:</span><br />
                          <strong>₹{monthlyRate.toLocaleString()} / month</strong>
                        </div>
                        <div style={{ padding: '6px', background: 'var(--surface-color)', borderRadius: '6px' }}>
                          <span style={{ color: 'var(--text-secondary)' }}>Semester Rate (6mo):</span><br />
                          <strong>₹{(monthlyRate * 6).toLocaleString()}</strong>
                        </div>
                        <div style={{ padding: '6px', background: 'var(--surface-color)', borderRadius: '6px', gridColumn: 'span 2' }}>
                          <span style={{ color: 'var(--text-secondary)' }}>Yearly Standard (12mo):</span><br />
                          <strong>₹{(monthlyRate * 12).toLocaleString()} / year</strong>
                        </div>
                      </div>
                    </div>

                    {/* Payment Trigger */}
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ width: '100%', padding: '12px', justifyContent: 'center', fontSize: '1rem', marginTop: '8px' }}
                      onClick={() => handleOpenPay('bus', calcFee)}
                    >
                      Pay Transport Fee & Issue Pass
                    </button>
                  </div>
                );
              })()}
            </div>
          </div>
        ) : (
          /* SECTION 2: PASS IS PAID - VALIDITY CHECKS */
          (() => {
            const issueDateObj = new Date(busPass.issueDate);
            const expiryDateObj = new Date(issueDateObj);
            expiryDateObj.setMonth(issueDateObj.getMonth() + busPass.durationMonths);
            const today = new Date();
            const isExpired = today > expiryDateObj;

            // Formatted Dates
            const formattedIssue = issueDateObj.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
            const formattedExpiry = expiryDateObj.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

            if (isExpired) {
              /* EXPIRED PASS VIEW - STOP VIEWING THE PASS DETAILS, SHOW SUSPENDED/RENEW MESSAGE */
              return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {/* Warning Box */}
                  <div style={{
                    border: '2px dashed var(--danger-color)',
                    background: 'rgba(239, 68, 68, 0.08)',
                    borderRadius: '16px',
                    padding: '24px',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px'
                  }}>
                    <ShieldAlert size={48} color="var(--danger-color)" />
                    <h3 style={{ color: 'var(--danger-color)', margin: 0, fontSize: '1.5rem' }}>E-PASS ACCESSIBILITY BLOCKED</h3>
                    <p style={{ margin: 0, maxWidth: '600px', fontSize: '1rem', color: 'var(--text-primary)', fontWeight: '500' }}>
                      Safety Lock Active: The college transport pass validity period of {busPass.durationMonths} months has expired.
                    </p>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      Issued on: <strong>{formattedIssue}</strong> | Expired on: <strong style={{ color: 'var(--danger-color)' }}>{formattedExpiry}</strong>
                    </p>
                    <p style={{ margin: '8px 0 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)', fontStyle: 'italic', maxWidth: '500px' }}>
                      In compliance with Swarna Bharathi Institute guidelines, student transport passes are strictly hidden/invalidated after their validation limit. Please renew your subscription to reactivate pass viewing features.
                    </p>
                    <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                      <button
                        className="btn btn-primary"
                        style={{ backgroundColor: 'var(--danger-color)' }}
                        onClick={() => {
                          setBusPass(prev => ({ ...prev, isPaid: false }));
                        }}
                      >
                        Renew / Configure New Route
                      </button>
                      
                      {/* Temporary testing reset inside the expired view */}
                      <button
                        className="btn"
                        style={{ background: 'var(--bg-color)', border: '1px solid var(--surface-border)' }}
                        onClick={() => {
                          setBusPass(prev => ({
                            ...prev,
                            issueDate: new Date().toISOString().split('T')[0]
                          }));
                        }}
                      >
                        Reset Issue Date to Today (Test Mode)
                      </button>
                    </div>
                  </div>

                  {/* College verification stamp inside the blocked status to show authenticity */}
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', background: 'var(--bg-color)', padding: '16px', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
                    <div style={{ border: '2px solid var(--danger-color)', padding: '6px 12px', borderRadius: '6px', textTransform: 'uppercase', color: 'var(--danger-color)', fontWeight: 'bold', fontSize: '0.75rem', transform: 'rotate(-3deg)' }}>
                      SBIT Transport Authority<br />
                      ★ PASS BLOCKED ★
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Verification Signature Status: <strong>EXPIRED/REVOKED</strong><br />
                      Authorized By: Chief Accounts Officer, SBIT Khammam.
                    </div>
                  </div>
                </div>
              );
            }

            /* ACTIVE E-PASS VIEW - DISPLAY BEAUTIFUL PVC CARD DESIGN */
            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--success-color)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--success-color)', display: 'inline-block' }}></span>
                    E-Pass Status: Active & Fully Verified
                  </span>
                  
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      className="btn"
                      style={{ fontSize: '0.85rem', padding: '6px 12px', background: 'var(--danger-color)', color: 'white' }}
                      onClick={() => setBusPass(prev => ({ ...prev, isPaid: false }))}
                    >
                      Reset / Change Route
                    </button>
                    <button
                      className="btn btn-primary"
                      style={{ fontSize: '0.85rem', padding: '6px 12px' }}
                      onClick={() => window.print()}
                    >
                      Print Digital Pass
                    </button>
                  </div>
                </div>

                {/* The E-Pass Card itself */}
                <div style={{
                  background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                  color: 'white',
                  borderRadius: '20px',
                  padding: '24px',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
                  border: '3px solid #d97706', /* Gold border for autonomous premium style */
                  maxWidth: '560px',
                  margin: '0 auto',
                  width: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                  fontFamily: '"SF Pro Display", -apple-system, sans-serif'
                }}>
                  {/* Holographic Security Overlay Pattern */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(217, 119, 6, 0.03) 35px, rgba(217, 119, 6, 0.03) 70px)',
                    pointerEvents: 'none'
                  }} />

                  {/* SBIT Header */}
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'center', borderBottom: '2px solid rgba(255,255,255,0.15)', paddingBottom: '12px', marginBottom: '16px' }}>
                    <img src="/logo.png" alt="SBIT Logo" style={{ width: '45px', height: '45px', objectFit: 'contain', background: 'white', borderRadius: '6px', padding: '2px' }} />
                    <div style={{ flex: 1 }}>
                      <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: '800', letterSpacing: '0.5px', color: '#f59e0b' }}>SWARNA BHARATHI INSTITUTE OF SCIENCE & TECHNOLOGY</h3>
                      <p style={{ margin: 0, fontSize: '0.65rem', textTransform: 'uppercase', opacity: 0.8, letterSpacing: '1px', fontWeight: 'bold' }}>College Bus Transport E-Pass • Autonomous Institution</p>
                    </div>
                  </div>

                  {/* Pass Main Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '20px', alignItems: 'start' }}>
                    {/* Left: Photo and QR code */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
                      <div style={{
                        width: '100px',
                        height: '120px',
                        borderRadius: '8px',
                        border: '2px solid rgba(255,255,255,0.2)',
                        overflow: 'hidden',
                        background: '#334155',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <img
                          src={user.photo || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120"}
                          alt="Student"
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      
                      {/* Security Barcode/QR Code */}
                      <div style={{ padding: '4px', background: 'white', borderRadius: '4px', display: 'flex', justifyContent: 'center' }}>
                        <img 
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=sbit-epass:${user.studentId}:${busPass.stopName}:${busPass.issueDate}`} 
                          alt="Security Code" 
                          style={{ width: '60px', height: '60px' }}
                        />
                      </div>
                    </div>

                    {/* Right: Pass Details */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px', fontSize: '0.85rem' }}>
                      <div>
                        <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>Student Name</span>
                        <div style={{ fontSize: '1.05rem', fontWeight: 'bold', color: '#f8fafc' }}>{user.name}</div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '8px' }}>
                        <div>
                          <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>HT / Roll No</span>
                          <div style={{ fontWeight: '600' }}>{user.studentId}</div>
                        </div>
                        <div>
                          <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>Branch</span>
                          <div style={{ fontWeight: '600' }}>{user.branch}</div>
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '8px' }}>
                        <div>
                          <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>Destination Stop</span>
                          <div style={{ fontWeight: 'bold', color: '#f59e0b' }}>{busPass.stopName}</div>
                        </div>
                        <div>
                          <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>Stop Category</span>
                          <div style={{ fontWeight: '600', textTransform: 'capitalize' }}>{busPass.stopCategory}</div>
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '8px', background: 'rgba(255,255,255,0.05)', padding: '6px', borderRadius: '6px' }}>
                        <div>
                          <span style={{ fontSize: '0.65rem', color: '#94a3b8', textTransform: 'uppercase' }}>Valid From</span>
                          <div style={{ fontWeight: '600', fontSize: '0.75rem' }}>{formattedIssue}</div>
                        </div>
                        <div>
                          <span style={{ fontSize: '0.65rem', color: '#94a3b8', textTransform: 'uppercase' }}>Valid Until</span>
                          <div style={{ fontWeight: 'bold', color: '#34d399', fontSize: '0.75rem' }}>{formattedExpiry}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pass Footer: College Verification Signature */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '12px', marginTop: '16px' }}>
                    {/* Authorized Stamp */}
                    <div style={{
                      border: '2px double #34d399',
                      color: '#34d399',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      fontSize: '0.6rem',
                      letterSpacing: '0.5px',
                      background: 'rgba(52, 211, 153, 0.05)',
                      transform: 'rotate(-4deg)'
                    }}>
                      SBIT Transport Cell<br />
                      ★ VERIFIED & APPROVED ★
                    </div>

                    {/* Authorized Signature */}
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: '"Georgia", serif', fontSize: '0.9rem', fontStyle: 'italic', fontWeight: 'bold', color: '#f1f5f9', marginBottom: '1px' }}>
                        M. Srinivasa Rao
                      </div>
                      <div style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 'bold' }}>
                        Chief Accounts Officer, SBIT
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tester date controls in active pass view to let user expire the pass and see safety block */}
                <div style={{ background: 'var(--bg-color)', border: '1px solid var(--surface-border)', padding: '16px', borderRadius: '12px', maxWidth: '560px', margin: '0 auto', width: '100%' }}>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '0.9rem' }}>🧪 Tester Date Controls</h4>
                  <p style={{ margin: '0 0 12px 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Change the E-Pass issue date below to test the validation period safety lock:
                  </p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      className="btn"
                      style={{ flex: 1, fontSize: '0.75rem', padding: '6px 12px', background: 'var(--surface-color)', border: '1px solid var(--surface-border)' }}
                      onClick={() => setBusPass(prev => ({
                        ...prev,
                        issueDate: new Date().toISOString().split('T')[0]
                      }))}
                    >
                      Set to Today (Active Pass)
                    </button>
                    <button
                      className="btn"
                      style={{ flex: 1, fontSize: '0.75rem', padding: '6px 12px', background: 'var(--surface-color)', border: '1px solid var(--surface-border)' }}
                      onClick={() => {
                        const d = new Date();
                        d.setMonth(d.getMonth() - 8);
                        setBusPass(prev => ({
                          ...prev,
                          issueDate: d.toISOString().split('T')[0]
                        }));
                      }}
                    >
                      Set 8 Months Ago (Forces Expiry)
                    </button>
                  </div>
                </div>
              </div>
            );
          })()
        )}
      </div>

      {/* Interactive Pay Modal & Receipt */}
      {showPayModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0,0,0,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          overflowY: 'auto',
          padding: '20px'
        }} className={step === 'receipt' ? '' : 'no-print'}>
          
          <div className="glass-card" style={{ 
            width: '100%', 
            maxWidth: step === 'receipt' ? '650px' : '480px', 
            background: 'var(--bg-color)', 
            border: step === 'receipt' ? '2px solid var(--surface-border)' : '1px solid var(--surface-border)',
            position: 'relative',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            
            {/* Close Button - Hide when processing or printing */}
            {step !== 'processing' && (
              <button 
                className="btn no-print" 
                onClick={() => setShowPayModal(false)}
                style={{ 
                  position: 'absolute', 
                  top: '12px', 
                  right: '12px', 
                  background: 'transparent', 
                  color: 'var(--text-secondary)',
                  padding: '4px' 
                }}
              >
                <X size={20} />
              </button>
            )}

            {/* STEP 1: Form Selection */}
            {step === 'form' && (
              <div>
                <h2>Pay Dues Online</h2>
                <form onSubmit={handleNextStep} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Select Fee Category</label>
                    <select className="form-input" value={selectedFee} onChange={(e) => {
                      setSelectedFee(e.target.value);
                      if (e.target.value) setPayAmount(fees[e.target.value].due.toString());
                    }} required>
                      <option value="">-- Choose Category --</option>
                      {Object.entries(fees).map(([key, value]) => (
                        value.due > 0 && <option key={key} value={key}>{key.toUpperCase()} Fee (Outstanding: ₹{value.due.toLocaleString()})</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Payment Amount (₹)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={payAmount}
                      onChange={(e) => setPayAmount(e.target.value)}
                      max={selectedFee ? fees[selectedFee].due : undefined}
                      min="1"
                      required
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
                    <button type="button" className="btn animate-hover" onClick={() => setShowPayModal(false)}>Cancel</button>
                    <button type="submit" className="btn btn-primary animate-hover">Next: Payment Mode</button>
                  </div>
                </form>
              </div>
            )}

            {/* STEP 2: Choose Payment Mode */}
            {step === 'mode' && (
              <div>
                <h2>Select Transaction Mode</h2>
                <p style={{ fontSize: '0.9rem' }}>Choose your preferred payment gateway for ₹{parseFloat(payAmount).toLocaleString()}</p>
                
                <div style={{ display: 'grid', gap: '12px', marginTop: '16px' }}>
                  <div 
                    onClick={() => setPaymentMode('upi')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '16px',
                      background: paymentMode === 'upi' ? 'rgba(59, 130, 246, 0.15)' : 'var(--surface-color)',
                      border: paymentMode === 'upi' ? '2px solid var(--accent-color)' : '1px solid var(--surface-border)',
                      borderRadius: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    <Smartphone size={24} color="var(--accent-color)" />
                    <div>
                      <h4 style={{ margin: 0 }}>UPI (GPay / PhonePe / QR Code)</h4>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Instant transfer using virtual address or QR code</p>
                    </div>
                  </div>

                  <div 
                    onClick={() => setPaymentMode('card')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '16px',
                      background: paymentMode === 'card' ? 'rgba(59, 130, 246, 0.15)' : 'var(--surface-color)',
                      border: paymentMode === 'card' ? '2px solid var(--accent-color)' : '1px solid var(--surface-border)',
                      borderRadius: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    <CreditCard size={24} color="var(--accent-color)" />
                    <div>
                      <h4 style={{ margin: 0 }}>Credit / Debit Card</h4>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Visa, MasterCard, RuPay, Maestro accepted</p>
                    </div>
                  </div>

                  <div 
                    onClick={() => setPaymentMode('netbanking')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '16px',
                      background: paymentMode === 'netbanking' ? 'rgba(59, 130, 246, 0.15)' : 'var(--surface-color)',
                      border: paymentMode === 'netbanking' ? '2px solid var(--accent-color)' : '1px solid var(--surface-border)',
                      borderRadius: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    <Landmark size={24} color="var(--accent-color)" />
                    <div>
                      <h4 style={{ margin: 0 }}>Net Banking</h4>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Secure login to primary Indian banks</p>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
                  <button type="button" className="btn" onClick={() => setStep('form')}>Back</button>
                  <button type="button" className="btn btn-primary" onClick={handleNextStep}>Proceed</button>
                </div>
              </div>
            )}

            {/* STEP 3: Enter Details based on mode */}
            {step === 'details' && (
              <div>
                <h2>Enter Payment Details</h2>
                <form onSubmit={handlePaySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
                  
                  {/* CARD PAYMENT DETAILS */}
                  {paymentMode === 'card' && (
                    <>
                      <div className="form-group">
                        <label className="form-label">Cardholder Name</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          placeholder="e.g. Chethan Harsha" 
                          value={cardHolder} 
                          onChange={(e) => setCardHolder(e.target.value)} 
                          required 
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Card Number</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          placeholder="xxxx xxxx xxxx xxxx" 
                          maxLength="19"
                          value={cardNo} 
                          onChange={(e) => setCardNo(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())} 
                          required 
                        />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <div className="form-group">
                          <label className="form-label">Expiry Date</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            placeholder="MM/YY" 
                            maxLength="5"
                            value={cardExpiry} 
                            onChange={(e) => setCardExpiry(e.target.value)} 
                            required 
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">CVV</label>
                          <input 
                            type="password" 
                            className="form-input" 
                            placeholder="***" 
                            maxLength="3"
                            value={cardCvv} 
                            onChange={(e) => setCardCvv(e.target.value)} 
                            required 
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* UPI PAYMENT DETAILS */}
                  {paymentMode === 'upi' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--surface-border)', paddingBottom: '12px' }}>
                        <button 
                          type="button" 
                          className="btn" 
                          style={{ 
                            flex: 1, 
                            background: !showQrCode ? 'var(--accent-color)' : 'var(--bg-color)',
                            color: !showQrCode ? 'white' : 'var(--text-primary)'
                          }}
                          onClick={() => setShowQrCode(false)}
                        >
                          UPI ID
                        </button>
                        <button 
                          type="button" 
                          className="btn" 
                          style={{ 
                            flex: 1, 
                            background: showQrCode ? 'var(--accent-color)' : 'var(--bg-color)',
                            color: showQrCode ? 'white' : 'var(--text-primary)'
                          }}
                          onClick={() => setShowQrCode(true)}
                        >
                          Scan QR Code
                        </button>
                      </div>

                      {!showQrCode ? (
                        <div className="form-group">
                          <label className="form-label">UPI ID / VPA</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            placeholder="username@bank" 
                            value={upiId} 
                            onChange={(e) => setUpiId(e.target.value)} 
                            required={!showQrCode}
                          />
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px', background: 'white', borderRadius: '12px' }}>
                          {/* Realistic Simulated Payment QR Code */}
                          <div style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '8px' }}>
                            <img 
                              src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=sbitfinance@sbi%26pn=SBIT%20College%20Fee%26am=%26cu=INR" 
                              alt="Payment QR Code" 
                              style={{ width: '150px', height: '150px' }}
                            />
                          </div>
                          <div style={{ color: '#333', textAlign: 'center', marginTop: '12px' }}>
                            <h4 style={{ margin: 0, fontSize: '0.9rem', color: '#111' }}>Swarna Bharathi Institute of Science & Tech</h4>
                            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#666' }}>Scan with GPay, PhonePe, or BHIM UPI to pay ₹{parseFloat(payAmount).toLocaleString()}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* NET BANKING DETAILS */}
                  {paymentMode === 'netbanking' && (
                    <div className="form-group">
                      <label className="form-label">Select Your Bank</label>
                      <select className="form-input" value={selectedBank} onChange={(e) => setSelectedBank(e.target.value)} required>
                        <option value="">-- Choose Popular Bank --</option>
                        <option value="State Bank of India">State Bank of India (SBI)</option>
                        <option value="HDFC Bank">HDFC Bank</option>
                        <option value="ICICI Bank">ICICI Bank</option>
                        <option value="Axis Bank">Axis Bank</option>
                        <option value="Punjab National Bank">Punjab National Bank (PNB)</option>
                        <option value="Union Bank of India">Union Bank of India</option>
                      </select>
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '12px' }}>
                    <button type="button" className="btn" onClick={() => setStep('mode')}>Back</button>
                    <button type="submit" className="btn btn-primary" style={{ background: 'var(--success-color)' }}>
                      Pay ₹{parseFloat(payAmount).toLocaleString()} Now
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* STEP 4: Processing State */}
            {step === 'processing' && (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <RefreshCw className="spin" size={48} color="var(--accent-color)" style={{ margin: '0 auto 20px auto', animation: 'spin 1.5s linear infinite' }} />
                <h3>Connecting to Bank Gateway</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '8px' }}>Processing payment. Please do not close or reload this window...</p>
                <style>{`
                  @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                  }
                `}</style>
              </div>
            )}

            {/* STEP 5: Digital Bill / Payment Receipt */}
            {step === 'receipt' && latestTxn && (
              <div style={{ padding: '4px' }}>
                {/* Print Header Action */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--surface-border)', paddingBottom: '12px' }} className="no-print">
                  <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--success-color)' }}>
                    <CheckCircle size={20} /> Payment Successful
                  </h3>
                  <button className="btn btn-primary" onClick={handlePrint} style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
                    <Printer size={16} /> Print Receipt
                  </button>
                </div>

                {/* Receipt Box styled for paper print */}
                <div style={{
                  background: '#ffffff',
                  color: '#1a1a1a',
                  padding: '24px',
                  borderRadius: '8px',
                  border: '2px solid #333333',
                  position: 'relative',
                  overflow: 'hidden',
                  fontFamily: 'sans-serif'
                }}>
                  {/* Subtle SBIT Watermark Logo */}
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '260px',
                    height: '260px',
                    backgroundImage: 'url(/logo.png)',
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    opacity: 0.05,
                    pointerEvents: 'none',
                    zIndex: 0
                  }} />

                  {/* Receipt Header details */}
                  <div style={{ display: 'flex', gap: '16px', borderBottom: '2px solid #333', paddingBottom: '16px', marginBottom: '20px', position: 'relative', zIndex: 1 }}>
                    <img src="/logo.png" alt="SBIT Logo" style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
                    <div style={{ flex: 1 }}>
                      <h2 style={{ fontSize: '1.2rem', margin: 0, fontWeight: 'bold', color: '#111' }}>SWARNA BHARATHI INSTITUTE OF SCIENCE & TECHNOLOGY</h2>
                      <p style={{ margin: '2px 0 0 0', fontSize: '0.75rem', fontWeight: 'bold', color: '#555', textTransform: 'uppercase' }}>(Autonomous)</p>
                      <p style={{ margin: '1px 0 0 0', fontSize: '0.7rem', color: '#666' }}>Approved by AICTE, Affiliated to JNTUH | Khammam, Telangana - 507002</p>
                    </div>
                  </div>

                  <div style={{ textAlign: 'center', marginBottom: '20px', position: 'relative', zIndex: 1 }}>
                    <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 'bold', textDecoration: 'underline', color: '#000' }}>E-RECEIPT FOR FEE PAYMENT</h3>
                  </div>

                  {/* Transaction metadata */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.8rem', borderBottom: '1px solid #ddd', paddingBottom: '12px', marginBottom: '16px', position: 'relative', zIndex: 1 }}>
                    <div><strong>Receipt No:</strong> {latestTxn.receiptNo}</div>
                    <div style={{ textAlign: 'right' }}><strong>Transaction ID:</strong> {latestTxn.id}</div>
                    <div><strong>Date & Time:</strong> {latestTxn.date} {latestTxn.time}</div>
                    <div style={{ textAlign: 'right' }}><strong>Payment Status:</strong> <span style={{ color: '#10b981', fontWeight: 'bold' }}>SUCCESS / PAID</span></div>
                  </div>

                  {/* Student particulars */}
                  <div style={{ background: '#f9fafb', padding: '12px', borderRadius: '6px', border: '1px solid #eee', fontSize: '0.85rem', marginBottom: '20px', position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div><strong>Student Name:</strong> {user.name}</div>
                      <div><strong>Roll / HT No:</strong> {user.studentId}</div>
                      <div><strong>Course & Branch:</strong> {user.course} ({user.branch})</div>
                      <div><strong>Academic Batch:</strong> {user.batch}</div>
                    </div>
                  </div>

                  {/* Bill ledger items */}
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', marginBottom: '24px', position: 'relative', zIndex: 1 }}>
                    <thead>
                      <tr style={{ background: '#eee', borderBottom: '1px solid #333' }}>
                        <th style={{ padding: '8px', textAlign: 'left', border: '1px solid #ddd' }}>S.No</th>
                        <th style={{ padding: '8px', textAlign: 'left', border: '1px solid #ddd' }}>Particulars (Fee Type)</th>
                        <th style={{ padding: '8px', textAlign: 'left', border: '1px solid #ddd' }}>Payment Mode</th>
                        <th style={{ padding: '8px', textAlign: 'right', border: '1px solid #ddd' }}>Amount Paid</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ padding: '8px', border: '1px solid #ddd' }}>1</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd', fontWeight: 'bold' }}>{latestTxn.type}</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd' }}>{latestTxn.method}</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'right', fontWeight: 'bold' }}>₹{latestTxn.amount.toLocaleString()}.00</td>
                      </tr>
                      <tr style={{ background: '#f5f5f5', fontWeight: 'bold', borderTop: '2px solid #333' }}>
                        <td colSpan="3" style={{ padding: '8px', textAlign: 'right', border: '1px solid #ddd' }}>Total Amount Paid:</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'right', color: '#10b981', fontSize: '0.95rem' }}>₹{latestTxn.amount.toLocaleString()}.00</td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Footer Verified Stamp and Sign block */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '30px', position: 'relative', zIndex: 1 }}>
                    {/* VERIFIED STAMP */}
                    <div style={{
                      border: '3px double #10b981',
                      color: '#10b981',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      textAlign: 'center',
                      transform: 'rotate(-6deg)',
                      fontSize: '0.75rem',
                      letterSpacing: '0.5px',
                      background: 'rgba(16, 185, 129, 0.05)',
                      boxShadow: '0 0 4px rgba(16,185,129,0.1)',
                      lineHeight: '1.2'
                    }}>
                      SBIT ACCOUNTS BR<br />
                      ★ VERIFIED ★<br />
                      <span style={{ fontSize: '0.65rem' }}>{latestTxn.date}</span>
                    </div>

                    {/* SIGNATURE */}
                    <div style={{ textAlign: 'right', paddingRight: '12px' }}>
                      <div style={{ fontFamily: '"Georgia", serif', fontSize: '1.1rem', fontStyle: 'italic', fontWeight: 'bold', color: '#333', marginBottom: '2px' }}>
                        M. Srinivasa Rao
                      </div>
                      <div style={{ borderTop: '1px solid #333', fontSize: '0.75rem', fontWeight: 'bold', color: '#555', paddingTop: '4px' }}>
                        Chief Accounts Officer
                      </div>
                      <div style={{ fontSize: '0.65rem', color: '#777' }}>SBIT (Autonomous) Khammam</div>
                    </div>
                  </div>
                </div>

                {/* Cancel/Close Footer Actions */}
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }} className="no-print">
                  <button type="button" className="btn btn-primary" onClick={() => setShowPayModal(false)}>Done</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
