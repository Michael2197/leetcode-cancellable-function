/**
 * @param {Generator} generator
 * @return {[Function, Promise]}
 */
var cancellable = function(generator) {
    let cancelled = false;

    const cancel = () => {
        cancelled = true;
    };

    const promise = new Promise((resolve, reject) => {

        function step(nextFn, arg) {
            let result;

            try {
                result = nextFn.call(generator, arg);
            } catch (error) {
                reject(error);
                return;
            }

            const { value, done } = result;

            if (done) {
                resolve(value);
                return;
            }

            Promise.resolve(value)
                .then(val => {
                    if (cancelled) {
                        step(generator.throw, "Cancelled");
                    } else {
                        step(generator.next, val);
                    }
                })
                .catch(err => {
                    if (cancelled) {
                        step(generator.throw, "Cancelled");
                    } else {
                        step(generator.throw, err);
                    }
                });
        }

        step(generator.next);
    });

    return [cancel, promise];
};