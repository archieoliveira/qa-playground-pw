import { expect, Locator, Page } from '@playwright/test';
import { text } from 'node:stream/consumers';

export class BasicElementsPage {
    //properties
    public oneClick: Locator;
    public doubleClick: Locator;
    private textArea: Locator;
    private customizedDropdown: Locator;
    private sliderInput: Locator;
    private controlToggleSwitch: Locator;
    public clickCounter: number = 0;

    constructor(private readonly page: Page) {
        this.page = page;
        this.oneClick = this.page
        .getByTestId('click-button');
        this.doubleClick = this.page
        .getByTestId('double-click-button');
        this.textArea = this.page
        .getByPlaceholder('Digite algo...');
        this.customizedDropdown = this.page
        .getByTestId('select-input');
        this.sliderInput = this.page
        .getByTestId('range-input');
        this.controlToggleSwitch = this.page
        .getByTestId('toggle-switch');
    };
};
