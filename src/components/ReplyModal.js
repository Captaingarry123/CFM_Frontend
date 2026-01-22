import React, { useState } from 'react';
import { X, Send, Reply } from 'lucide-react';
import { Modal, Button, Input } from './common';
import toast from 'react-hot-toast';
import { api } from '../utils/api';

const ReplyModal = ({ isOpen, onClose, messageId, originalMessage, onReplySent }) => {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) {
      toast.error('Please enter a message');
      return;
    }

    try {
      setSending(true);
      await api.post(`/notifications/${messageId}/reply`, {
        message: message.trim()
      });
      
      toast.success('Reply sent successfully');
      setMessage('');
      onClose();
      if (onReplySent) {
        onReplySent();
      }
    } catch (error) {
      console.error('Error sending reply:', error);
      toast.error(error.response?.data?.message || 'Failed to send reply');
    } finally {
      setSending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Reply to Message" size="md">
      <div className="space-y-4">
        {/* Original Message Preview */}
        {originalMessage && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
            <div className="flex items-start gap-2">
              <div className="flex-1">
                <p className="text-xs font-medium text-gray-700 mb-1">
                  {originalMessage.metadata?.senderName || 'Sender'}
                </p>
                <p className="text-xs text-gray-600 mb-1">
                  {originalMessage.title}
                </p>
                <p className="text-xs text-gray-500">
                  {originalMessage.message}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Reply Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Reply
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your reply here..."
            rows={5}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            disabled={sending}
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={sending}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSend}
            disabled={sending || !message.trim()}
          >
            <Send className="h-4 w-4 mr-2" />
            {sending ? 'Sending...' : 'Send Reply'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ReplyModal;
