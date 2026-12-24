class Solution {
    reverse(x) {
        let r = 0;
        const INT_MAX = 2 ** 31 - 1;
        const INT_MIN = -(2 ** 31);

        while (x !== 0) {
            let digit = x % 10;

            if (
                r > Math.trunc(INT_MAX / 10) ||
                r < Math.trunc(INT_MIN / 10) ||
                (r === Math.trunc(INT_MAX / 10) && digit > 7) ||
                (r === Math.trunc(INT_MIN / 10) && digit < -8)
            ) {
                return 0;
            }

            r = r * 10 + digit;
            x = Math.trunc(x / 10);
        }

        return r;
    }
}
