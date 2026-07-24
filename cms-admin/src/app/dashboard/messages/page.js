'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleMessageRead, deleteMessage } from '../../../store/cmsSlice';
import { Mail, MailOpen, Trash2, Phone, Calendar, User, Info, MessageSquare } from 'lucide-react';

export default function MessagesDashboardPage() {
  const dispatch = useDispatch();
  const { messages } = useSelector((state) => state.cms);
  const [filter, setFilter] = useState('all'); // all, unread, read
  const [selectedMsgId, setSelectedMsgId] = useState(null);

  const activeMessages = messages.filter((m) => {
    if (filter === 'unread') return !m.isRead;
    if (filter === 'read') return m.isRead;
    return true;
  });

  const selectedMessage = messages.find((m) => m.id === selectedMsgId);

  const handleToggleRead = async (msg) => {
    await dispatch(toggleMessageRead({ id: msg.id, isRead: !msg.isRead }));
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this message permanently?')) {
      await dispatch(deleteMessage(id));
      if (selectedMsgId === id) setSelectedMsgId(null);
    }
  };

  const selectMessage = async (msg) => {
    setSelectedMsgId(msg.id);
    if (!msg.isRead) {
      await dispatch(toggleMessageRead({ id: msg.id, isRead: true }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b border-border pb-4">
        <h1 className="text-3xl font-extrabold tracking-tight">Client <span className="text-primary">Inquiries</span></h1>
        <p className="text-muted mt-2 text-sm">Review feedback and messages submitted by users on the public contact form.</p>
      </div>

      {/* Message Filter controls */}
      <div className="flex border border-border bg-background/50 rounded-lg p-1 w-fit gap-1 text-xs font-bold uppercase shrink-0">
        {['all', 'unread', 'read'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded cursor-pointer ${
              filter === f ? 'bg-primary text-background' : 'text-muted hover:text-white'
            }`}
          >
            {f} ({messages.filter(m => f === 'all' || (f === 'unread' ? !m.isRead : m.isRead)).length})
          </button>
        ))}
      </div>

      {/* Grid Layout: List vs Detail */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-stretch min-h-[480px]">
        {/* Left Side: Messages list */}
        <div className="md:col-span-2 glass-panel p-4 border border-border space-y-3 overflow-y-auto max-h-[500px]">
          <h2 className="text-xs font-bold text-muted uppercase tracking-wider">Inbox List</h2>
          <div className="space-y-2">
            {activeMessages.map((msg) => {
              const active = selectedMsgId === msg.id;
              return (
                <div
                  key={msg.id}
                  onClick={() => selectMessage(msg)}
                  className={`p-3.5 rounded-lg border text-left cursor-pointer transition-all ${
                    active 
                      ? 'bg-primary/10 border-primary text-primary font-bold shadow-[0_2px_8px_rgba(124,240,61,0.1)]' 
                      : 'bg-background/40 border-border/80 text-muted hover:border-border hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold truncate max-w-[120px]">{msg.name}</span>
                    <span className="text-[9px] text-muted">{new Date(msg.createdAt).toLocaleDateString()}</span>
                  </div>
                  <h4 className="text-xs font-bold mt-1 text-white truncate">{msg.subject}</h4>
                  
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/40">
                    <span className={`flex items-center gap-1 text-[9px] font-bold uppercase ${
                      msg.isRead ? 'text-muted' : 'text-primary'
                    }`}>
                      {msg.isRead ? <MailOpen className="h-3 w-3" /> : <Mail className="h-3 w-3" />}
                      <span>{msg.isRead ? 'Read' : 'Unread'}</span>
                    </span>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(msg.id);
                      }}
                      className="p-1 rounded hover:bg-red-500/10 text-red-400 hover:text-red-500 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
            {activeMessages.length === 0 && (
              <div className="text-center py-12 text-muted text-xs">No messages match this filter.</div>
            )}
          </div>
        </div>

        {/* Right Side: Message details */}
        <div className="md:col-span-3">
          {selectedMessage ? (
            <div className="glass-panel p-6 border border-border h-full flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between border-b border-border pb-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white leading-tight">{selectedMessage.subject}</h3>
                    <p className="text-xs text-primary font-bold flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5" />
                      <span>{selectedMessage.name} &lt;{selectedMessage.email}&gt;</span>
                    </p>
                  </div>
                  
                  <button
                    onClick={() => handleToggleRead(selectedMessage)}
                    className="flex items-center gap-1 px-3 py-1 border border-border rounded-lg text-xs font-semibold text-muted hover:text-white hover:bg-border/30 transition-all cursor-pointer"
                  >
                    {selectedMessage.isRead ? <Mail className="h-3.5 w-3.5" /> : <MailOpen className="h-3.5 w-3.5" />}
                    <span>Mark {selectedMessage.isRead ? 'Unread' : 'Read'}</span>
                  </button>
                </div>

                {/* Info block */}
                <div className="grid grid-cols-2 gap-4 bg-background/40 p-3 rounded-lg border border-border/60 text-xs text-muted">
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-primary" />
                    <span>Phone: {selectedMessage.phone || 'Not Provided'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    <span>Date: {new Date(selectedMessage.createdAt).toLocaleString()}</span>
                  </div>
                </div>

                {/* Message Content */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted uppercase">Message Body</label>
                  <div className="p-4 rounded-lg bg-background/60 border border-border text-sm text-muted leading-relaxed whitespace-pre-wrap min-h-[150px]">
                    {selectedMessage.message}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-4 border-t border-border flex justify-end">
                <button
                  onClick={() => handleDelete(selectedMessage.id)}
                  className="flex items-center gap-1.5 px-4 py-2 border border-red-500/30 hover:bg-red-500/10 text-red-400 font-bold rounded-lg text-xs transition-colors cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete Message</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-panel flex-1 border border-border flex flex-col items-center justify-center p-12 text-center text-muted gap-3 h-full">
              <MessageSquare className="h-12 w-12 text-border" />
              <h2 className="text-base font-extrabold text-white">No Message Selected</h2>
              <p className="text-xs max-w-sm">Select an inquiry from the inbox list to read it, review caller details, or update its read states.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
