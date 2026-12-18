const STORAGE_KEY = 'rushi-bank-demo-v1';
const $ = (id) => document.getElementById(id);
const money = (n) => new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR'}).format(Number(n || 0));
const loadState = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {accounts:[],transactions:[]}; }
  catch { return {accounts:[],transactions:[]}; }
};
let state = loadState();
let editingAccountNumber = null;
const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
const toast = (message) => {
  $('toast').textContent = message; $('toast').classList.add('show');
  clearTimeout(toast.timer); toast.timer = setTimeout(()=>$('toast').classList.remove('show'), 2600);
};
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const render = () => {
  const total = state.accounts.reduce((sum,a)=>sum+a.balance,0);
  $('totalBalance').textContent = money(total);
  $('accountCount').textContent = state.accounts.length;
  $('transactionCount').textContent = state.transactions.length;
  const query = $('searchAccounts').value.trim().toLowerCase();
  const filtered = state.accounts.filter(a => a.name.toLowerCase().includes(query) || a.number.toLowerCase().includes(query));
  $('accountRows').innerHTML = filtered.map(a => `<tr>
    <td class="account-id">#${escapeHtml(a.number)}</td>
    <td><span class="customer-name">${escapeHtml(a.name)}</span><span class="customer-email">${escapeHtml(a.email)}</span></td>
    <td><strong>${money(a.balance)}</strong></td><td><span class="status">Active</span></td>
    <td class="actions-cell"><button class="row-action" data-edit="${escapeHtml(a.number)}">Edit</button><button class="row-action danger-action" data-delete="${escapeHtml(a.number)}">Delete</button></td></tr>`).join('');
  $('emptyAccounts').classList.toggle('hidden', filtered.length !== 0);
  $('txAccount').innerHTML = '<option value="">Choose an account</option>' + state.accounts.map(a=>`<option value="${escapeHtml(a.number)}">#${escapeHtml(a.number)} · ${escapeHtml(a.name)}</option>`).join('');
  $('transactionRows').innerHTML = [...state.transactions].reverse().slice(0,30).map(t=>`<tr>
    <td>#${escapeHtml(t.id)}</td><td class="account-id">#${escapeHtml(t.account)}</td>
    <td class="${t.type==='DEPOSIT'?'type-credit':'type-debit'}">${t.type}</td>
    <td>${new Date(t.date).toLocaleString('en-IN')}</td><td>${money(t.amount)}</td><td>${money(t.balanceAfter)}</td></tr>`).join('');
  $('activityCount').textContent = `${state.transactions.length} records`;
  $('emptyTransactions').classList.toggle('hidden', state.transactions.length !== 0);
};
const createDialog = $('accountDialog');
function prepareCreate() {
  editingAccountNumber = null;
  $('accountError').textContent = '';
  $('accountForm').reset();
  $('openingBalance').value = '0';
  $('dialogEyebrow').textContent = 'NEW CUSTOMER';
  $('dialogTitle').textContent = 'Create account';
  $('saveAccountBtn').textContent = 'Create account';
  $('balanceLabel').textContent = 'Opening balance (₹)';
  $('openingBalance').disabled = false;
  createDialog.showModal();
}
$('openCreate').addEventListener('click', prepareCreate);
const closeDialog = () => createDialog.close();
$('closeDialog').addEventListener('click',closeDialog);
$('cancelCreate').addEventListener('click',closeDialog);
$('accountForm').addEventListener('submit',(event)=>{
  event.preventDefault();
  const name=$('customerName').value.trim(), email=$('customerEmail').value.trim();
  const opening=Number($('openingBalance').value);
  if(name.length<2 || !/^\S+@\S+\.\S+$/.test(email) || !Number.isFinite(opening) || opening<0) {
    $('accountError').textContent='Enter valid customer details and a non-negative opening balance.'; return;
  }
  if (editingAccountNumber) {
    const account = state.accounts.find(a => a.number === editingAccountNumber);
    if (!account) { $('accountError').textContent = 'Account no longer exists.'; return; }
    account.name = name;
    account.email = email;
    save(); render(); closeDialog(); toast(`Account #${account.number} updated.`);
  } else {
    let number;
    do { number = String(Math.floor(1000000000 + Math.random()*9000000000)); }
    while(state.accounts.some(a=>a.number===number));
    state.accounts.push({number,name,email,balance:opening,createdAt:new Date().toISOString()});
    if(opening>0) state.transactions.push({id:crypto.randomUUID().slice(0,8).toUpperCase(),account:number,type:'DEPOSIT',amount:opening,balanceAfter:opening,date:new Date().toISOString()});
    save(); render(); closeDialog(); toast(`Demo account #${number} created.`);
  }
});
function transact(type) {
  const number=$('txAccount').value, amount=Number($('txAmount').value);
  const account=state.accounts.find(a=>a.number===number);
  if(!account) return toast('Please select an account.');
  if(!Number.isFinite(amount)||amount<=0) return toast('Enter an amount greater than zero.');
  if(type==='WITHDRAWAL' && amount>account.balance) return toast('Insufficient demo balance.');
  account.balance = Number((account.balance + (type==='DEPOSIT'?amount:-amount)).toFixed(2));
  state.transactions.push({id:crypto.randomUUID().slice(0,8).toUpperCase(),account:number,type,amount,balanceAfter:account.balance,date:new Date().toISOString()});
  save(); render(); $('txAmount').value=''; toast(`${type==='DEPOSIT'?'Deposit':'Withdrawal'} recorded in demo.`);
}
$('depositBtn').addEventListener('click',()=>transact('DEPOSIT'));
$('withdrawBtn').addEventListener('click',()=>transact('WITHDRAWAL'));
$('searchAccounts').addEventListener('input',render);
$('accountRows').addEventListener('click',(e)=>{
  const editButton=e.target.closest('[data-edit]');
  const deleteButton=e.target.closest('[data-delete]');
  if (editButton) {
    const account = state.accounts.find(a => a.number === editButton.dataset.edit);
    if (!account) return;
    editingAccountNumber = account.number;
    $('accountError').textContent = '';
    $('customerName').value = account.name;
    $('customerEmail').value = account.email;
    $('openingBalance').value = account.balance;
    $('openingBalance').disabled = true;
    $('dialogEyebrow').textContent = 'UPDATE CUSTOMER';
    $('dialogTitle').textContent = 'Edit account details';
    $('saveAccountBtn').textContent = 'Save changes';
    $('balanceLabel').textContent = 'Current balance (₹) — managed through deposits/withdrawals';
    createDialog.showModal();
    return;
  }
  if (deleteButton) {
    const number = deleteButton.dataset.delete;
    const account = state.accounts.find(a => a.number === number);
    if (!account) return;
    if (!confirm(`Delete account ${number} belonging to ${account.name}? This also removes its transaction history from this browser.`)) return;
    state.accounts = state.accounts.filter(a => a.number !== number);
    state.transactions = state.transactions.filter(t => t.account !== number);
    save(); render(); toast(`Account #${number} deleted.`);
  }
});
$('resetBtn').addEventListener('click',()=>{
  if(!confirm('Clear all demo accounts and transactions from this browser?'))return;
  state={accounts:[],transactions:[]}; save(); render(); toast('Demo data cleared.');
});
$('todayLabel').textContent = new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
$('year').textContent = new Date().getFullYear();
render();
