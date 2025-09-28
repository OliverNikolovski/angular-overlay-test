import { OverlayContainer } from "@angular/cdk/overlay";
import {Injectable} from '@angular/core';
import {_isTestEnvironment} from '@angular/cdk/platform';

@Injectable({ providedIn: 'root' })
export class ScopedOverlayContainer extends OverlayContainer {

  protected override _createContainer() {
    const containerClass = 'cdk-overlay-container';

    if (this._platform.isBrowser || _isTestEnvironment()) {
      const oppositePlatformContainers = this._document.querySelectorAll(
        `.${containerClass}[platform="server"], ` + `.${containerClass}[platform="test"]`,
      );

      // Remove any old containers from the opposite platform.
      // This can happen when transitioning from the server to the client.
      for (let i = 0; i < oppositePlatformContainers.length; i++) {
        oppositePlatformContainers[i].remove();
      }
    }

    const container = this._document.createElement('div');
    container.classList.add(containerClass);

    if (_isTestEnvironment()) {
      container.setAttribute('platform', 'test');
    } else if (!this._platform.isBrowser) {
      container.setAttribute('platform', 'server');
    }

    // this._document.body.appendChild(container);
    const host = this._document.querySelector('#my-overlay-host');
    if (!host) {
      throw new Error("Host is null");
    }
    host.appendChild(container);
    this._containerElement = container;
  }

}

