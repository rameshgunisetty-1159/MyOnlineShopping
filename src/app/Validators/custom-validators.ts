import { AbstractControl, ValidationErrors } from "@angular/forms";

export class CustomValidators {

    static noSpaces(control: AbstractControl): ValidationErrors | null {
        console.log(control.get('name'));
        console.log(control.get('capacity'));
        const value = control.value as string;

        if (value && value.includes(' ')) {
            return { noSpaces: 'Spaces are not allowed in the product name.' };
        }
        return null;
    }

    static maxAllowedSpaces(maxSpaces: number) {
        return (control: AbstractControl): ValidationErrors | null => {
            console.log(control.get('name'));
            console.log(control.get('capacity'));
            const value = control.value as string;
            const spaceCount = (value.match(/ /g) || []).length;
            if (spaceCount > maxSpaces) {
                return { maxAllowedSpaces: `You can only have up to ${maxSpaces} spaces in the product name.` };
            }
            return null;
        };
    }

}