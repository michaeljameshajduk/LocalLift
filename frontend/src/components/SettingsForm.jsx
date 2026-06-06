import React, { useState, useEffect } from 'react';
import { Save, Bell, Smartphone, Globe, QrCode, Loader2 } from 'lucide-react';

const API_BASE = 'http://localhost:3000/api';
const BUSINESS_ID = 'test-biz-qr';

const SettingsForm = () => {
  const [settings, setSettings] = useState({
    businessName: '',
    textBackEnabled: false,
    textTemplate: '',
    reviewReplyEnabled: false
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [qrCode, setQrCode] = useState(null);
  const [generatingQr, setGeneratingQr] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/dashboard/settings?businessId=${BUSINESS_ID}`)
      .then(res => res.json())
      .then(json => {
        setSettings(json);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching settings:', err);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/dashboard/settings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...settings, businessId: BUSINESS_ID }),
      });
      if (res.ok) {
        alert('Settings saved successfully!');
      }
    } catch (err) {
      console.error('Error saving settings:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleGenerateQR = async () => {
    setGeneratingQr(true);
    try {
      const res = await fetch(`${API_BASE}/business/${BUSINESS_ID}/qr`);
      const json = await res.json();
      setQrCode(json.qrCode);
    } catch (err) {
      console.error('Error generating QR:', err);
    } finally {
      setGeneratingQr(false);
    }
  };

  if (loading) {
    return <div className="max-w-3xl p-12 text-center animate-pulse bg-white rounded-3xl border border-gray-100 shadow-sm">
      <Loader2 className="animate-spin mx-auto text-trust-blue mb-4" size={32} />
      <p className="text-gray-400">Loading settings...</p>
    </div>;
  }

  return (
    <div className="max-w-3xl space-y-6 pb-20">
      {/* General Settings */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h3 className="font-bold text-gray-900 text-lg mb-6 flex items-center gap-2">
          <Globe size={20} className="text-trust-blue" />
          General Settings
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
            <input
              type="text"
              value={settings.businessName}
              onChange={(e) => setSettings({...settings, businessName: e.target.value})}
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-trust-blue focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* QR Code Center */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h3 className="font-bold text-gray-900 text-lg mb-6 flex items-center gap-2">
          <QrCode size={20} className="text-trust-blue" />
          Review Capture QR Code
        </h3>
        <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-100 rounded-2xl">
          {qrCode ? (
            <div className="text-center space-y-4">
              <img src={qrCode} alt="Business QR Code" className="w-48 h-48 mx-auto shadow-sm rounded-lg" />
              <p className="text-sm text-gray-500">Scan this code to test your review flow.</p>
              <a 
                href={qrCode} 
                download="locallift-qr.png"
                className="inline-block text-trust-blue text-sm font-bold hover:underline"
              >
                Download PNG
              </a>
            </div>
          ) : (
            <button 
              onClick={handleGenerateQR}
              disabled={generatingQr}
              className="bg-gray-50 hover:bg-gray-100 text-gray-600 font-semibold py-4 px-8 rounded-xl transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {generatingQr ? <Loader2 className="animate-spin" size={20} /> : <QrCode size={20} />}
              Generate My QR Code
            </button>
          )}
        </div>
      </div>

      {/* Missed Call Text-Back */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
            <Smartphone size={20} className="text-trust-blue" />
            Missed-Call Text-Back
          </h3>
          <button
            onClick={() => setSettings({...settings, textBackEnabled: !settings.textBackEnabled})}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
              settings.textBackEnabled ? 'bg-trust-blue' : 'bg-gray-200'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.textBackEnabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
        
        <div className={`space-y-4 transition-opacity duration-200 ${settings.textBackEnabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Auto-Response Message</label>
            <textarea
              rows={3}
              value={settings.textTemplate}
              onChange={(e) => setSettings({...settings, textTemplate: e.target.value})}
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-trust-blue focus:border-transparent outline-none transition-all resize-none"
            />
            <p className="mt-2 text-xs text-gray-400 italic">This message will be sent instantly to any missed calls.</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end sticky bottom-8">
        <button 
          onClick={handleSave}
          disabled={saving}
          className="bg-trust-blue text-white font-bold py-4 px-10 rounded-2xl shadow-xl shadow-blue-200 active:scale-[0.98] transition-all flex items-center gap-2 disabled:opacity-70"
        >
          {saving ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
          Save All Changes
        </button>
      </div>
    </div>
  );
};

export default SettingsForm;
