const bcrypt = require('bcryptjs');
const hash = '$2a$10$tZ2M9Ksz.ZkUfL52i.5T7eJtD2t0tT9w0Q5X08xGeqXN50d750VnK';

const tests = ['password', 'admin123', 'admin', 'password123', 'talentbridge', 'talentbridge123'];
for (let t of tests) {
  if (bcrypt.compareSync(t, hash)) {
    console.log(`MATCH FOUND: "${t}"`);
    process.exit(0);
  }
}
console.log('No match found.');
