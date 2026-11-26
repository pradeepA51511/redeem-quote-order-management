import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';

export default function ProtectedRoute({ children, requireManager = false }) {
  const currentUser = useStore((state) => state.currentUser);
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  if (requireManager && currentUser.role !== 'manager') {
    toast.error('Access restricted. Manager privileges required.');
    return <Navigate to="/admin/dashboard" replace />;
  }

  return children;
}
