import {inject, Injectable } from '@angular/core';
import {TEST_TOKEN} from '../tokens';

@Injectable({
  providedIn: 'root'
})
export class TestService {
  testToken = inject(TEST_TOKEN);

  constructor() {
    console.log('test token',this.testToken)
  }
}
