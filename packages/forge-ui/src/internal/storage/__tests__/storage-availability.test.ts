import {
  blockStorage,
  countStorageWrites,
  failStorageWrites,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';

// The module remembers a successful probe, so each test loads a fresh copy.
async function loadStorage() {
  vi.resetModules();
  return import('../index.ts');
}

afterEach(resetThemeEnvironment);

describe('storage availability', () => {
  it('is available when localStorage can be read and written', async () => {
    const { isStorageAvailable } = await loadStorage();

    expect(isStorageAvailable()).toBe(true);
  });

  it('leaves no probe value behind', async () => {
    const { isStorageAvailable } = await loadStorage();

    isStorageAvailable();

    expect(window.localStorage.length).toBe(0);
  });

  it('is unavailable when reading localStorage itself throws', async () => {
    const { isStorageAvailable } = await loadStorage();
    blockStorage();

    expect(isStorageAvailable()).toBe(false);
  });

  it('is unavailable when writes throw', async () => {
    const { isStorageAvailable } = await loadStorage();
    failStorageWrites();

    expect(isStorageAvailable()).toBe(false);
  });

  it('still reads saved values when writes throw, as full storage does', async () => {
    const { isStorageAvailable, readStorage } = await loadStorage();
    window.localStorage.setItem('forge-test', 'dark');
    failStorageWrites();

    expect(isStorageAvailable()).toBe(false);
    expect(readStorage('forge-test')).toBe('dark');
  });

  it('checks again after a failure, so storage unblocked later is used', async () => {
    const { isStorageAvailable } = await loadStorage();
    blockStorage();
    expect(isStorageAvailable()).toBe(false);

    resetThemeEnvironment();

    expect(isStorageAvailable()).toBe(true);
  });

  it('probes only once after a success', async () => {
    const { isStorageAvailable } = await loadStorage();
    const writes = countStorageWrites();

    isStorageAvailable();
    isStorageAvailable();

    expect(writes()).toBe(1);
  });
});
