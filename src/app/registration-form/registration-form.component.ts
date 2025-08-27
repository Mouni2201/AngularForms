import { Component } from '@angular/core';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'app-registration-form',
  templateUrl: './registration-form.component.html',
  styleUrls: ['./registration-form.component.css']
})
export class RegistrationFormComponent {

  DetailsAboutStudentName(studentDetails:NgModel, stuEmail:NgModel, StudentMessage:NgModel){
    // console.log(studentDetails);  //object
    // console.log(studentDetails.errors); //errors

    //  console.log(stuEmail);  //object
    // console.log(stuEmail.errors); //errors
    console.log(StudentMessage);
    
  }
  DetailsAboutForm(registrationForm:any){
    console.log(registrationForm);
  }
}
