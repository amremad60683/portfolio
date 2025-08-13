import { Component, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact implements OnDestroy {
  contactForm: FormGroup;
  isSubmitting = false;
  showSuccess = false;
  private successTimeout?: any;
  private readonly fieldLabels: Record<string, string> = {
    firstName: 'First name',
    lastName: 'Last name',
    email: 'Email',
    service: 'Service',
    message: 'Message'
  };
  services: string[] = [
    'Web Application',
    'Frontend Development',
    'Backend/API',
    'Full‑Stack Project',
    'UI/UX Design',
    'Consultation'
  ];

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      service: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return field ? field.invalid && (field.dirty || field.touched) : false;
  }

  getFieldError(fieldName: string): string {
    const field = this.contactForm.get(fieldName);
    if (!field || !field.errors) return '';

    const label = this.fieldLabels[fieldName] || fieldName;

    if (field.errors['required']) return `${label} is required`;
    if (field.errors['email']) return 'Please enter a valid email address';
    if (field.errors['minlength']) {
      const requiredLength = field.errors['minlength'].requiredLength;
      return `${label} must be at least ${requiredLength} characters`;
    }

    return '';
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      this.isSubmitting = true;

      // Simulate form submission with better UX
      setTimeout(() => {
        this.isSubmitting = false;
        this.showSuccess = true;
        this.contactForm.reset();

        // Show success immediately, then auto-dismiss quickly
        this.animateSuccess();
        this.successTimeout = setTimeout(() => {
          this.dismissSuccess();
        }, 900);
      }, 300);
    } else {
      // Mark all fields as touched to trigger validation display
      Object.keys(this.contactForm.controls).forEach(key => {
        const control = this.contactForm.get(key);
        control?.markAsTouched();
      });

      // Add shake animation for invalid form
      this.animateFormShake();
    }
  }

  dismissSuccess(): void {
    this.showSuccess = false;
    if (this.successTimeout) clearTimeout(this.successTimeout);
  }

  ngOnDestroy(): void {
    if (this.successTimeout) clearTimeout(this.successTimeout);
  }

  private animateSuccess(): void {
    if (typeof window !== 'undefined') {
      const successElement = document.querySelector('.success-message');
      if (successElement) {
        successElement.classList.add('animate-success');
      }
    }
  }

  private animateFormShake(): void {
    if (typeof window !== 'undefined') {
      const formElement = document.querySelector('.contact-form');
      if (formElement) {
        formElement.classList.add('shake');
        setTimeout(() => {
          formElement.classList.remove('shake');
        }, 500);
      }
    }
  }

  // Real-time validation feedback
  onFieldChange(fieldName: string): void {
    const field = this.contactForm.get(fieldName);
    if (field && field.valid && field.dirty) {
      this.addFieldSuccess(fieldName);
    }
  }

  private addFieldSuccess(fieldName: string): void {
    if (typeof window !== 'undefined') {
      const fieldElement = document.querySelector(`[formControlName="${fieldName}"]`);
      if (fieldElement) {
        fieldElement.classList.add('field-success');
        setTimeout(() => {
          fieldElement.classList.remove('field-success');
        }, 2000);
      }
    }
  }
}
