import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';

// Validador personalizado (igual lógica del profesor, dentro del componente)
const passwordMatchValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {

  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  if (!password || !confirmPassword) {
    return null;
  }

  return password.value === confirmPassword.value
    ? null
    : { passwordMismatch: true };

};

@Component({
  selector: 'app-register-form',
  templateUrl: './register-form.component.html',
  styleUrl: './register-form.component.scss',
})
export class RegisterFormComponent {

  form: FormGroup;

  userData: any = null;

  showPassword = false;

  constructor(private fb: FormBuilder) {

    this.form = this.fb.group(
      {
        name: [
          null,
          [
            Validators.required,
            Validators.minLength(3),
          ],
        ],

        email: [
          null,
          [
            Validators.required,
            Validators.email,
          ],
        ],

        username: [
          null,
          [
            Validators.required,
            Validators.pattern(/^[a-zA-Z0-9_]+$/),
          ],
        ],

        password: [
          null,
          [
            Validators.required,
            Validators.minLength(8),
          ],
        ],

        confirmPassword: [
          null,
          [
            Validators.required,
          ],
        ],

        age: [
          null,
          [
            Validators.required,
            Validators.min(15),
            Validators.max(90),
          ],
        ],

        terms: [
          false,
          [
            Validators.requiredTrue,
          ],
        ],
      },
      {
        validators: passwordMatchValidator,
      }
    );
  }

  onClick() {

    this.form.markAllAsTouched();

    if (this.form.valid) {

      const {
        password,
        confirmPassword,
        ...data
      } = this.form.getRawValue();

      this.userData = data;

      console.log(this.userData);

      alert('Usuario registrado correctamente');

      this.form.reset();

    }

  }

  togglePassword() {

    this.showPassword = !this.showPassword;

  }

  passwordsDoNotMatch() {

    return (
      this.form.hasError('passwordMismatch') &&
      this.form.get('confirmPassword')?.touched
    );

  }

  isInvalid(controlName: string, errorCode: string) {

    const control = this.form.get(controlName);

    if (!control) {
      return false;
    }

    return control.hasError(errorCode) && control.touched;

  }

}