import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {

  constructor(private fb : FormBuilder, private authService : AuthService){}

  registerForm = this.fb.group({
     username : ['',Validators.required],
     email : ['',[Validators.required,Validators.email]],
     password : ['',Validators.required],
     role : ['USER']
  });

  submit(){
    if(this.registerForm.valid){
      this.authService.register(this.registerForm.value).subscribe(res => alert(res + "User successfully registered") );
    }
  }

}
