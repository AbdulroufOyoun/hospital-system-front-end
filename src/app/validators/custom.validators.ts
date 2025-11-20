import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Custom Validators للمشروع
 */
export class CustomValidators {
  /**
   * التحقق من رقم الهاتف
   * يقبل أرقام فقط، من 7 إلى 15 رقم
   */
  static phone(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    const phoneRegex = /^[0-9]{7,15}$/;
    const isValid = phoneRegex.test(control.value);

    return isValid ? null : { phone: { value: control.value } };
  }

  /**
   * التحقق من رقم الهوية
   * يقبل أرقام فقط، من 8 إلى 20 رقم
   */
  static idNumber(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    const idRegex = /^[0-9]{8,20}$/;
    const isValid = idRegex.test(control.value);

    return isValid ? null : { idNumber: { value: control.value } };
  }

  /**
   * التحقق من تطابق كلمات المرور
   */
  static passwordMatch(
    passwordControlName: string,
    confirmPasswordControlName: string
  ): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const password = control.get(passwordControlName);
      const confirmPassword = control.get(confirmPasswordControlName);

      if (!password || !confirmPassword) {
        return null;
      }

      if (password.value !== confirmPassword.value) {
        confirmPassword.setErrors({ passwordMismatch: true });
        return { passwordMismatch: true };
      }

      if (confirmPassword.hasError('passwordMismatch')) {
        delete confirmPassword.errors?.['passwordMismatch'];
        if (Object.keys(confirmPassword.errors || {}).length === 0) {
          confirmPassword.setErrors(null);
        }
      }

      return null;
    };
  }

  /**
   * التحقق من قوة كلمة المرور
   * يجب أن تحتوي على: حرف كبير، حرف صغير، رقم، ورمز خاص
   * طولها على الأقل 8 أحرف
   */
  static strongPassword(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    const strongPasswordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    const isValid = strongPasswordRegex.test(control.value);

    return isValid ? null : { strongPassword: { value: control.value } };
  }

  /**
   * التحقق من التاريخ (يجب أن يكون في الماضي)
   */
  static pastDate(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const isValid = selectedDate < today;

    return isValid ? null : { pastDate: { value: control.value } };
  }

  /**
   * التحقق من التاريخ (يجب أن يكون في المستقبل)
   */
  static futureDate(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const isValid = selectedDate > today;

    return isValid ? null : { futureDate: { value: control.value } };
  }

  /**
   * التحقق من أن القيمة ليست مسافة فقط
   */
  static notWhitespace(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    const isValid = control.value.trim().length > 0;

    return isValid ? null : { notWhitespace: { value: control.value } };
  }

  /**
   * التحقق من أن القيمة رقم موجب
   */
  static positiveNumber(control: AbstractControl): ValidationErrors | null {
    if (!control.value && control.value !== 0) {
      return null;
    }

    const num = Number(control.value);
    const isValid = !isNaN(num) && num > 0;

    return isValid ? null : { positiveNumber: { value: control.value } };
  }
}
