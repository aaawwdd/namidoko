// 今月の行に印をつける
import { $, monthNow } from './data.js';
$(`tr[data-month="${monthNow()}"]`)?.classList.add('now');
