import React from 'react';
import {useLocation} from 'react-router-dom';
import ContactSection from './ContactSection.jsx';

export default function RouteContact() {
  const {pathname} = useLocation();
  return pathname.startsWith('/projects/') ? <ContactSection/> : null;
}
