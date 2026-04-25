import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // nameControl = new FormControl('');
  // emailControl = new FormControl('');
  // passwordControl = new FormControl('');
  // numberControl = new FormControl('');
  // addressControl = new FormControl('');
  // form = new FormGroup({
  //   name: this.nameControl,
  //   email: this.emailControl,
  //   password: this.passwordControl,
  //   number: this.numberControl,
  //   address: this.addressControl
  // });
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      number: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
      address: ['', Validators.required],
    });
  };

  showValue() {
    if (this.form.valid) {
      console.log(this.form.value);
      alert('Form Data: ' + JSON.stringify(this.form.value, null, 2));
    } else {
      alert('Please fill in all fields correctly!');
    }
  }
}
