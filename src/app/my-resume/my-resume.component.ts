import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EducationResumeComponent } from '../education-resume/education-resume.component';
import { ExperienceResumeComponent } from "../experience-resume/experience-resume.component";
import { AwardsResumeComponent } from "../awards-resume/awards-resume.component";
import { SkillsResumeComponent } from '../skills-resume/skills-resume.component';

@Component({
    selector: 'app-my-resume',
    standalone: true,
    templateUrl: './my-resume.component.html',
    styleUrl: './my-resume.component.scss',
    imports: [FormsModule, ReactiveFormsModule, CommonModule, EducationResumeComponent, ExperienceResumeComponent, AwardsResumeComponent,SkillsResumeComponent]
})
export class MyResumeComponent {
  readonly sections = [
    { id: 'Experience', label: 'Experience & Projects' },
    { id: 'Skills', label: 'Professional Skills' },
    { id: 'Awards', label: 'Awards' },
    { id: 'Education', label: 'Education' },
  ] as const;

  showingTab: typeof this.sections[number]['id'] = 'Experience';
}
