import { Injectable, NotFoundException } from '@nestjs/common';

export interface Siswa {
    nisn: string,
    nama: string,
    alamat: string,
    umur: number
}

@Injectable()
export class SiswaService {
    private siswa: Siswa[] = [
        {nisn: '001', nama: 'Budi', alamat: 'Jakarta', umur: 16},
        {nisn: '002', nama: 'Siti', alamat: 'Bandung', umur: 16},
        {nisn: '003', nama: 'Andi', alamat: 'Surabaya', umur: 17},
    ];

    findAll() {
        return this.siswa;
    }

    findOne(nisn: string) {
        const siswa = this.siswa.find(item => item.nisn === nisn);
         if (!siswa) throw new NotFoundException(`Siswa dengan Nisn ${nisn} tidak ditemukan`);
        return siswa;
    }

    create(s: Siswa) {
        this.siswa.push(s);
        return s;
    }

    update(nisn: string, s:Siswa) {
        const siswa = this.findOne(nisn);
        Object.assign(siswa, s);
        return siswa;
    }

    remove(nisn: string) {
        const index = this.siswa.findIndex(item => item.nisn === nisn);
        if (index === -1) throw new NotFoundException(`Siswa dengan Nisn ${nisn} tidak ditemukan`);
        this.siswa.splice(index, 1);
    }


}