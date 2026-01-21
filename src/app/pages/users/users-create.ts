import { Component, signal, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UsersService } from '../../services/users';

@Component({
  selector: 'app-users-create',
  imports: [ReactiveFormsModule],
  templateUrl: './users-create.html',
  styleUrls: ['./users-create.css'],
})
export class UsersCreateComponent {
  private usersService = inject(UsersService);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  saving = signal(false);

  userForm: FormGroup = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
  });

  onSubmit(): void {
    if (this.userForm.valid) {
      this.saving.set(true);
      this.usersService.addUser(this.userForm.value).subscribe({
        next: () => {
          this.saving.set(false);
          this.router.navigate(['/users']);
        },
        error: () => {
          this.saving.set(false);
          alert('Error al agregar usuario');
        },
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/users']);
  }
}
