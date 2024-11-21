// import { Pipe, PipeTransform } from '@angular/core';

// @Pipe({
//     name: 'truncate',
//     standalone: true,
// })
// export class TruncatePipe implements PipeTransform {

//     transform(value: string, limit: number = 10): string {
//         if (!value) {
//             return '';
//         }
//         if (value.length > limit) {
//             const extension = value.split('.').pop();
//             const truncatedValue = value.substring(0, limit - 1) + '... ';
//             return extension ? `${truncatedValue}.${extension}` : truncatedValue;
//         }
//         return value;
//     }

// }


import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'truncate',
    standalone: true,
})
export class TruncatePipe implements PipeTransform {

    transform(value: string, limit: number = 10): string {
        if (!value) {
            return '';
        }
        const extension = value.split('.').pop();
        const filename = value.replace(`.${extension}`, '');

        if (filename.length > limit) {
            const start = filename.substring(0, limit / 2);
            const end = filename.substring(filename.length - limit / 2, filename.length);
            return `${start}...${end}.${extension}`;
        }
        return value;
    }

}
