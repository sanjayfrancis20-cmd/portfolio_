'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateHomeContent, updateContactInfo } from '../../../store/cmsSlice';
import { Save, User, ShieldCheck, Mail, Phone, MapPin, Globe } from 'lucide-react';

export default function HomeConfigPage() {
  const dispatch = useDispatch();
  const { home, contact } = useSelector((state) => state.cms);

  // Form State - Home content
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [description, setDescription] = useState('');
  const [profileImageUrl, setProfileImageUrl] = useState('');
  const [resumePdfUrl, setResumePdfUrl] = useState('');

  // Form State - Contact info
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  const [savingHome, setSavingHome] = useState(false);
  const [savingContact, setSavingContact] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Sync state with store data on fetch completion
  useEffect(() => {
    if (home) {
      setName(home.name || '');
      setRole(home.role || '');
      setDescription(home.description || '');
      setProfileImageUrl(home.profileImageUrl || '');
      setResumePdfUrl(home.resumePdfUrl || '');
    }
    if (contact) {
      setPhone(contact.phone || '');
      setEmail(contact.email || '');
      setAddress(contact.address || '');
    }
  }, [home, contact]);

  const showFeedback = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 4000);
  };

  const handleHomeSubmit = async (e) => {
    e.preventDefault();
    setSavingHome(true);
    try {
      const action = await dispatch(updateHomeContent({
        name, role, description, profileImageUrl, resumePdfUrl
      }));
      if (updateHomeContent.fulfilled.match(action)) {
        showFeedback('Home layout settings saved successfully.', 'success');
      } else {
        showFeedback(action.payload || 'Failed to update Home layout.', 'error');
      }
    } catch {
      showFeedback('Network failure.', 'error');
    } finally {
      setSavingHome(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSavingContact(true);
    try {
      const action = await dispatch(updateContactInfo({
        phone, email, address
      }));
      if (updateContactInfo.fulfilled.match(action)) {
        showFeedback('Contact coordinates saved successfully.', 'success');
      } else {
        showFeedback(action.payload || 'Failed to update contact info.', 'error');
      }
    } catch {
      showFeedback('Network failure.', 'error');
    } finally {
      setSavingContact(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Main & Contact <span className="text-primary">Config</span></h1>
          <p className="text-muted mt-2 text-sm">Update home page developer greetings, banners, and coordinate directories.</p>
        </div>
      </div>

      {/* Floating feedback alert */}
      {message.text && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl border text-sm transition-all duration-300 animate-slide-in ${
          message.type === 'success' 
            ? 'bg-emerald-950/90 border-emerald-500/30 text-emerald-200' 
            : 'bg-red-950/90 border-red-500/30 text-red-200'
        }`}>
          <ShieldCheck className={`h-5 w-5 ${message.type === 'success' ? 'text-emerald-400' : 'text-red-400'}`} />
          <p className="font-semibold">{message.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Banner configurations */}
        <form onSubmit={handleHomeSubmit} className="glass-panel p-6 border border-border flex flex-col justify-between space-y-6">
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2 border-b border-border pb-3 mb-5">
              <User className="h-5 w-5 text-primary" />
              <span>Landing Bio Settings</span>
            </h2>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-muted uppercase">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 glass-input text-sm"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-muted uppercase">Developer Role</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-2.5 glass-input text-sm"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-muted uppercase">Introduction Bio</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="4"
                  className="w-full px-4 py-2.5 glass-input text-sm resize-none"
                  required
                ></textarea>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-muted uppercase">Profile Image Link</label>
                <input
                  type="url"
                  value={profileImageUrl}
                  onChange={(e) => setProfileImageUrl(e.target.value)}
                  className="w-full px-4 py-2.5 glass-input text-sm"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-muted uppercase">CV PDF Asset Link</label>
                <input
                  type="text"
                  value={resumePdfUrl}
                  onChange={(e) => setResumePdfUrl(e.target.value)}
                  className="w-full px-4 py-2.5 glass-input text-sm"
                  required
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border mt-6">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-background font-bold rounded-lg text-sm border-2 border-primary hover:bg-transparent hover:text-primary transition-all duration-150 shadow-[0_4px_10px_rgba(124,240,61,0.25)] cursor-pointer disabled:opacity-50"
              disabled={savingHome}
            >
              {savingHome ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent"></div>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Save Bio Config</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Contact configurations */}
        <form onSubmit={handleContactSubmit} className="glass-panel p-6 border border-border flex flex-col justify-between space-y-6">
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2 border-b border-border pb-3 mb-5">
              <Globe className="h-5 w-5 text-primary" />
              <span>Contact Coordinates</span>
            </h2>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-muted uppercase flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  <span>Telephone Number</span>
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 glass-input text-sm"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-muted uppercase flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-primary" />
                  <span>Email Address</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 glass-input text-sm"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-muted uppercase flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span>Mailing Address</span>
                </label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows="4"
                  className="w-full px-4 py-2.5 glass-input text-sm resize-none"
                  required
                ></textarea>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border mt-6">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-background font-bold rounded-lg text-sm border-2 border-primary hover:bg-transparent hover:text-primary transition-all duration-150 shadow-[0_4px_10px_rgba(124,240,61,0.25)] cursor-pointer disabled:opacity-50"
              disabled={savingContact}
            >
              {savingContact ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent"></div>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Save Contact Details</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
