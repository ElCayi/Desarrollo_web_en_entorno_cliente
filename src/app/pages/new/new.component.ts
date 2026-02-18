import { Component, inject } from "@angular/core";
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { SeriesService } from "../../services/series.service";

@Component({
  selector: "app-new",
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: "./new.component.html"
})
export class NewComponent {
  private fb = inject(FormBuilder);
  private seriesService = inject(SeriesService);
  private router = inject(Router);

  createdId: string | number | null = null;

  form: FormGroup = this.fb.group({
    title: ["", [Validators.required, Validators.minLength(3)]],
    channel: ["", [Validators.required]],
    rating: [0, [Validators.required, Validators.min(0), Validators.max(10)]]
  });

  onSubmit(): void {
    if (this.form.valid) {
      this.seriesService.create(this.form.value).subscribe(response => {
        this.createdId = response.id ?? null;
        setTimeout(() => this.router.navigate(["/home"]), 3000);
      });
    }
  }
}
