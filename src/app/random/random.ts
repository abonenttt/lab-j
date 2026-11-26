import { Component, Input, OnInit } from '@angular/core';
import { Random as RandomService } from '../random';

@Component({
  selector: 'app-random',
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class Random implements OnInit {
  myNumber!: number;
  @Input() max: number = 10;

  constructor(private randomService: RandomService) {}

  ngOnInit(): void {
    // Możesz od razu wylosować wartość startową, jeśli chcesz, np.:
    // this.btnClick();
  }

  btnClick(): void {
    this.myNumber = this.randomService.randomNumber(this.max);
  }

  isSmallerThanHalf(): boolean {
    return this.myNumber <= this.max / 2;
  }
}