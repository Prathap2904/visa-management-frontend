import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  constructor(private fb : FormBuilder,private authService : AuthService){}

  loginForm = this.fb.group({
    email : ['',Validators.required],
    password : ['',Validators.required]
  })

  login(){
    this.authService.login(this.loginForm.value).subscribe((res : any) => {
      localStorage.setItem("token",res.token)
    alert("login successfully")})
  }

}
