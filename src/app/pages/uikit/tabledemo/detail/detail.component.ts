import { Component } from '@angular/core';
import { SHARED_MODULES } from '../../../../shared/shared.module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-detail',
  standalone:true,
  imports: [SHARED_MODULES],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss'
})
export class DetailComponent {
  form!: FormGroup;

  listboxValues = [{ name: 'Option 1' }, { name: 'Option 2' }];
  dropdownValues = [{ name: 'One' }, { name: 'Two' }];
  multiselectCountries = [{ name: 'Vietnam', code: 'VN' }, { name: 'USA', code: 'US' }];
  treeSelectNodes = []; // Bạn tự fill dữ liệu tree
  selectButtonValues = [{ name: 'A' }, { name: 'B' }];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      inputText1: ['', Validators.required],
      inputText2: ['', [Validators.required, Validators.minLength(3)]],
      inputText3: [{ value: '', disabled: true }],
      inputText4: ['', Validators.pattern(/^[a-zA-Z0-9]+$/)],

      iconInput1: ['', Validators.required],
      iconInput2: [''],

      floatValue: ['', Validators.required],
      textarea: ['', [Validators.required, Validators.maxLength(500)]],

      autoComplete: [[], Validators.required],
      calendarValue: [null, Validators.required],
      inputNumberValue: [null, [Validators.required, Validators.min(1), Validators.max(1000)]],

      sliderValue: [0, [Validators.required]],
      ratingValue: [null],
      colorValue: ['#000000'],
      knobValue: [0, [Validators.min(-50), Validators.max(50)]],
      checkboxValue: [[], Validators.required],
      switchValue: [false],

      listboxValue: [null, Validators.required],
      dropdownValue: [null, Validators.required],
      multiselectSelectedCountries: [[], Validators.required],
      selectedNode: [null],

      toggleValue: [false],
      selectButtonValue: [null],

      inputGroupUsername: ['', Validators.required],
      inputGroupPrice: [null, [Validators.required, Validators.min(0)]],
      inputGroupKeyword: [''],
      inputGroupConfirmCheckbox: [false], 
      inputGroupConfirm: ['', Validators.required]
    });
  }

  submitForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log('Form Value:', this.form.value);
  }
}
