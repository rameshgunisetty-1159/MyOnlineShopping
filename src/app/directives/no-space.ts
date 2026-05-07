import { Directive } from "@angular/core";
import { AbstractControl, Validator } from "@angular/forms";

@Directive({
    selector: '[noSpace]',
    providers: [{
        provide: 'NG_VALIDATORS',
        useExisting: NoSpaceDirective,
    }]
})
export class NoSpaceDirective implements Validator {
    validate(control: AbstractControl) {

        const value = control.value as string;

        if (value && value.includes(' ')) {
            return { noSpace: 'Spaces are not allowed in the product name.' };
        }

        return null;
    }
}