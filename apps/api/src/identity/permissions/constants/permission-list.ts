import { Permission } from '../permission.entity';

export const PERMISSION_LIST: Partial<Permission>[] = [
  // Permissions with Orders
  { slug: 'create_order', name: 'Create Order' },
  { slug: 'edit_order', name: 'Edit Order' },
  { slug: 'delete_order', name: 'Delete Order' },

  // Permissions with Staffs
  { slug: 'create_staff', name: 'Create Staff' },
  { slug: 'edit_staff', name: 'Edit Staff' },
  { slug: 'delete_staff', name: 'Delete Staff' },
];
