import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatChipsModule } from '@angular/material/chips';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { PerformerService } from '../performer/performer.service';
import { MatIcon } from '@angular/material/icon';
import { Performer } from '../interfaces/user.interface';
import { tap } from 'rxjs/operators';

interface EventType {
  id: number;
  name: string;
  description: string;
}

interface SelectedPerformer {
  performer_id:number;
  stage_name:string
}

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatAutocompleteModule,
    MatChipsModule,
    MatIcon,
  ],
  templateUrl: './event-form.component.html',
  styleUrls: ['./event-form.component.css']
})
export class EventFormComponent implements OnInit {
  eventForm: FormGroup;
  categories: EventType[] = [];
  separatorKeysCodes: number[] = [ENTER, COMMA];
  performerCtrl = new FormControl('');
  allPerformers: Performer[] = [];
  selectedPerformers: SelectedPerformer[] = [];
  filteredPerformers: Observable<Performer[]>;

  constructor(private fb: FormBuilder, private performerService: PerformerService) {
    this.eventForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      date: ['', Validators.required],
      time: ['', Validators.required],
      venue: ['', Validators.required],
      category: ['', Validators.required],
      ticketPrice: ['', [Validators.required, Validators.min(0)]],
      capacity: ['', [Validators.required, Validators.min(1)]],
      imageUrl: ['', Validators.required],
    });

    this.filteredPerformers = this.performerCtrl.valueChanges.pipe(
      startWith(''),
      tap((value)=> console.log(value)),
      map((value) => this._filterPerformers(value || ''))
    );
  }

  ngOnInit(): void {
    this.performerService.getPerformers().subscribe(performers => {
      this.allPerformers = performers;
    });
    this.performerService.getEventTypes().subscribe(categories => {
      this.categories = categories;
    });
  }

  private _filterPerformers(value: string): Performer[] {
    const filterValue = value.toLowerCase();
    return this.allPerformers.filter(performer =>
      performer.stage_name.toLowerCase().includes(filterValue)
    );
  }

  addPerformer(event: any): void {
    const value = (event.value || '').trim();
    if (value && !this.selectedPerformers.includes(value)) {
      this.selectedPerformers.push(value);
    }
    event.chipInput!.clear();
    this.performerCtrl.setValue(null);
  }

  removePerformer(performer: SelectedPerformer): void {
    const index = this.selectedPerformers.indexOf(performer);
    if (index >= 0) {
      this.selectedPerformers.splice(index, 1);
    }
    console.log(this.selectedPerformers);
  }

  selectPerformer(event: any): void {
    const value = event.option.value;
    if (!this.selectedPerformers.includes(value)) {
      this.selectedPerformers.push(value);
      this.allPerformers = this.allPerformers.filter(
        performer => !this.selectedPerformers.some(
          selected => selected.performer_id === performer.performer_id
        )
      );

    } 
    this.performerCtrl.setValue(null);
  }

  onSubmit() {
    if (this.eventForm.valid && this.selectedPerformers.length > 0) {
      const formValue = {
        ...this.eventForm.value,
        performers: this.selectedPerformers.map(performer => performer.performer_id)
      };
      console.log('Form submitted:', formValue);
      // Here you would typically call a service to save the event
    } else {
      this.markFormGroupTouched(this.eventForm);
      if (this.selectedPerformers.length === 0) {
        this.performerCtrl.setErrors({ 'required': true });
        this.performerCtrl.markAsTouched();
      }
    }
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }
}
