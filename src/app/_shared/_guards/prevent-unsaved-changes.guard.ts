// import { CanDeactivateFn } from '@angular/router';
// import { UsersEditComponent } from '../users/users-edit/users-edit.component';

// export const preventUnsavedChangesGuard: CanDeactivateFn<UsersEditComponent> = (component) => {
//   if (component.editForm?.dirty) {
//     return confirm('Are you sure you want to continue? Any unsaved changes will be lost');
//   }

//   return true;
// };

// import { CanDeactivateFn } from '@angular/router';
// import { InputsComponent } from '../../dashboard/components-list/inputs/inputs.component';

// export const preventUnsavedChangesGuard: CanDeactivateFn<InputsComponent> = (component) => {
//   if (component.form?.dirty) {
//     return confirm('Are you sure you want to continue? Any unsaved changes will be lost');
//   }

//   return true;
// };

import { CanDeactivateFn } from '@angular/router';
import { ComponentsListComponent } from '../../dashboard/components-list/components-list.component';

export const preventUnsavedChangesGuard: CanDeactivateFn<ComponentsListComponent> = (component) => {
  return component.canDeactivate();
};
