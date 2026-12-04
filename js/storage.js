(function (root) {
    'use strict';

    function createStorage(getStorage, onError) {
        return {
            read(key) {
                try {
                    return getStorage().getItem(key);
                } catch (error) {
                    onError(error);
                    return null;
                }
            },
            write(key, value) {
                try {
                    getStorage().setItem(key, value);
                    return true;
                } catch (error) {
                    onError(error);
                    return false;
                }
            }
        };
    }

    root.DinStorage = Object.freeze({ createStorage });
    if (typeof module !== 'undefined') module.exports = root.DinStorage;
})(globalThis);
