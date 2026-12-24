/** Treasury & Cash. Second signatory: releases payments and wages, and looks after the bank accounts. */
import { TREASURY } from '../../../components/finance/roles';
import nav from './nav';

const definition = {
  portalId: 'treasury-manager', // login role, URL segment and permission key
  role: TREASURY,
  title: 'Treasury & Cash Portal',
  nav,
};

export default definition;
