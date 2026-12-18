import { useEffect, useState } from 'react';
import {
  collection,
  onSnapshot,
  query,
  doc,
  updateDoc
} from 'firebase/firestore';
import { db } from './firebase';

function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [error, setError] = useState('');

  useEffect(() => {
    const reportsQuery = query(collection(db, 'reports')
    );

    const unsubscribe = onSnapshot(
      reportsQuery,
      (snapshot) => {
        setReports(
          snapshot.docs.map((reportDoc) => ({
            id: reportDoc.id,
            ...reportDoc.data()
          }))
        );
        setError('');
      },
      (firebaseError) => {
        console.error('Reports listener error:', firebaseError);
        setError('Reports load nahi ho paaye. Firebase connection check karein.');
      }
    );

    return unsubscribe;
  }, []);

  const pendingReports = reports.filter(
    (report) => report.status !== 'Resolved'
  );
  const resolvedReports = reports.filter(
    (report) => report.status === 'Resolved'
  );
  const filteredReports =
  activeTab === 'Pending'
    ? pendingReports
    : activeTab === 'Resolved'
      ? resolvedReports
      : reports;
      const markAsResolved = async (reportId) => {
  try {
    await updateDoc(doc(db, 'reports', reportId), {
      status: 'Resolved'
    });
  } catch (error) {
    console.error('Error updating report:', error);
    setError('Could not update the report. Please try again.');
  }
};

  return (
    <main className="admin-dashboard">
      <div className="dashboard-header">
 <div>
  <span className="hero-tag">ROAD SAFETY CONTROL CENTER</span>
  <h1>Admin Dashboard</h1>
  <p>Review community reports and track road safety progress.</p>
</div>
  <button
    type="button"
    onClick={() => window.location.reload()}
  >
    Back to Home
  </button>
</div>

      <section className="dashboard-stats">
        <article className="dashboard-stat">
          <span>Total Reports</span>
          <strong>{reports.length}</strong>
        </article>

        <article className="dashboard-stat">
          <span>Pending Reports</span>
          <strong>{pendingReports.length}</strong>
        </article>

        <article className="dashboard-stat">
          <span>Resolved Reports</span>
          <strong>{resolvedReports.length}</strong>
        </article>
      </section>

      {error && <p role="alert">{error}</p>}

      <div className="report-tabs">
  {['All', 'Pending', 'Resolved'].map((tab) => (
    <button
      key={tab}
      type="button"
      className={activeTab === tab ? 'active' : ''}
      onClick={() => setActiveTab(tab)}
    >
      {tab}
    </button>
  ))}
</div>

      {filteredReports.length === 0 && !error ? (
        <p>no reports available yet</p>
      ) : (
        <section className="report-list">
          {filteredReports.map((report) => (
           <article className="report-card" key={report.id}>
  <h3>{report.hazardType || 'Road hazard'}</h3>

  <p><strong>Location:</strong> {report.location || '—'}</p>
  <p><strong>Description:</strong> {report.description || '—'}</p>
  <p>
    <strong>Status:</strong> {report.status || 'Pending'}
  </p>

  {report.status !== 'Resolved' && (
    <button
      type="button"
      onClick={() => markAsResolved(report.id)}
    >
      Mark as Resolved
    </button>
  )}
</article>
          ))}
        </section>
      )}
    </main>
  );
}

export default AdminDashboard;