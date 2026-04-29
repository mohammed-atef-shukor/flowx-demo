import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bell } from 'lucide-react';
import { useDemoContext } from '@/core/providers/DemoProvider';
 
export default function NotificationToast() {
  const { notifications, dismissNotification } = useDemoContext();

  useEffect(() => {
    const timers = notifications.map((n) =>
      setTimeout(() => dismissNotification(n.id), 4000)
    );
    return () => {
      timers.forEach(clearTimeout);
    };
  }, [notifications, dismissNotification]);

  return (
    <div className="fixed top-4 right-4 z-[90] space-y-2 pointer-events-none">
      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, y: -12, x: 12 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -8, x: 8 }}
            className="pointer-events-auto bg-navy-900 text-white px-4 py-3 rounded-xl shadow-elevated text-sm font-semibold flex items-center gap-2"
          >
            <Bell size={14} className="text-teal-500" />
            {n.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
