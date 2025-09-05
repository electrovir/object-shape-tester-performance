import {awaitedForEach, getEnumValues, log, type AnyFunction} from '@augment-vir/common';
import {bigObject} from './big-object.js';

enum PackageVersion {
    Five = 'five',
    Six = 'six',
}

async function runBenchmark(version: PackageVersion) {
    const {mockBigShape, assertValidShape} =
        version === PackageVersion.Five
            ? await import('./big-object-shape5.js')
            : await import('./big-object-shape6.js');

    const start = Date.now();
    const count = 100;

    for (let i = 0; i < count; i++) {
        (assertValidShape as AnyFunction)(bigObject, mockBigShape);
    }

    const duration = Date.now() - start;

    log.info(`${version}: ${duration}ms`);
}

await awaitedForEach(getEnumValues(PackageVersion), runBenchmark);
