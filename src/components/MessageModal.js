import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { Modal, Button, Input } from './common';
import toast from 'react-hot-toast';
import { api } from '../utils/api';

const MessageModal = ({ isOpen, onClose, staffId, staffName }) => {
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState('');
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!subject.trim() || !message.trim()) {
      toast.error('Please enter both subject and message');
      return;
    }

    try {
      setSending(true);
      // Create notification/message for staff
      await api.post('/notifications', {
        type: 'message',
        title: subject.trim(),
        message: message.trim(),
        recipient_id: staffId,
        recipient_type: 'staff'
      });
      
      toast.success('Message sent successfully');
      setMessage('');
      setSubject('');
      onClose();
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error(error.response?.data?.message || 'Failed to send message');
    } finally {
      setSending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Send Message to ${staffName || 'Staff'}`}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Subject
          </label>
          <Input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter message subject..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Message
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your message..."
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2 justify-end">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={sending}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSend}
            disabled={sending}
          >
            <Send className="h-4 w-4 mr-2" />
            {sending ? 'Sending...' : 'Send Message'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default MessageModal;
