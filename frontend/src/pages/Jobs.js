import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/index.css';
import '../styles/stylet.css';

const featuredJobs = [
	{
		_id: 'swiggy-static',
		companyLogo: '/images/company1.png',
		jobTitle: 'Product Management Intern',
		companyName: 'Swiggy',
		jobSalary: '30,000',
		disability: 'Hard Of Hearing',
		jobLocation: 'Mumbai',
		timeAgo: 'Featured',
		customLink: '/swiggy-job'
	},
	{
		_id: 'google-static',
		companyLogo: '/images/company2.png',
		jobTitle: 'Google Product Designer',
		companyName: 'Google',
		jobSalary: '30,000',
		disability: 'Visually Impaired',
		jobLocation: 'Delhi/NCR',
		timeAgo: 'Featured',
		customLink: '/google-job'
	},
	{
		_id: 'figma-static',
		companyLogo: '/images/company3.png',
		jobTitle: 'Assistant Associate Manager',
		companyName: 'Figma',
		jobSalary: '30,000',
		disability: 'Person With Autism',
		jobLocation: 'Pune',
		timeAgo: 'Featured',
		customLink: '/figma-job'
	},
	{
		_id: 'microsoft-static',
		companyLogo: '/images/company4.png',
		jobTitle: 'Software Development Intern',
		companyName: 'Microsoft',
		jobSalary: '30,000',
		disability: 'Visually Impaired',
		jobLocation: 'Bangalore',
		timeAgo: 'Featured',
		customLink: '/microsoft-job'
	},
	{
		_id: 'uber-static',
		companyLogo: '/images/company5.png',
		jobTitle: 'Operations And Logistics Intern',
		companyName: 'Uber',
		jobSalary: '30,000',
		disability: 'Visually Impaired',
		jobLocation: 'Gurugram',
		timeAgo: 'Featured',
		customLink: '/uber-job'
	},
	{
		_id: 'flipkart-static',
		companyLogo: '/images/company6.png',
		jobTitle: 'Junior Software Developer',
		companyName: 'Flipkart',
		jobSalary: '30,000',
		disability: 'Dumb And Deaf',
		jobLocation: 'Delhi/NCR',
		timeAgo: 'Featured',
		customLink: '/flipkart-job'
	}
];

function Jobs() {
	const location = useLocation();
	const [jobSearch, setJobSearch] = useState('');
	const [jobSearchLocation, setJobSearchLocation] = useState('');
	const [disabilityCounts, setDisabilityCounts] = useState({});
	const [roles, setRoles] = useState([]);
	const [availableRoles, setAvailableRoles] = useState([]);
	const [posts, setPosts] = useState([]);
	const [allPosts, setAllPosts] = useState([]);

	useEffect(() => {
		if (location.state) {
			if (location.state.jobSearch) setJobSearch(location.state.jobSearch);
			if (location.state.jobSearchLocation) setJobSearchLocation(location.state.jobSearchLocation);
		}

		const fetchJobs = async () => {
			try {
				const res = await axios.get('http://localhost:5000/api/jobs');
				const apiJobs = res.data;
				const combinedJobs = [...featuredJobs, ...apiJobs];
				
				setPosts(combinedJobs);
				setAllPosts(combinedJobs);
				
				// Calculate dynamic counts
				const counts = {};
				combinedJobs.forEach(job => {
					if (job.disability) {
						const d = job.disability;
						counts[d] = (counts[d] || 0) + 1;
					}
				});
				setDisabilityCounts(counts);

				// Extract dynamic roles (Job Titles)
				const uniqueRoles = [...new Set(combinedJobs.map(job => job.jobTitle).filter(Boolean))];
				setAvailableRoles(uniqueRoles);

			} catch (err) {
				console.error("Error fetching jobs:", err);
				setPosts(featuredJobs);
				setAllPosts(featuredJobs);
			}
		};
		fetchJobs();
	}, []);

	const applyFilters = () => {
		let filtered = [...allPosts];

		if (jobSearch.trim()) {
			const term = jobSearch.toLowerCase().trim();
			filtered = filtered.filter(post => 
				(post.jobTitle && post.jobTitle.toLowerCase().includes(term)) || 
				(post.companyName && post.companyName.toLowerCase().includes(term))
			);
		}

		if (jobSearchLocation.trim()) {
			const term = jobSearchLocation.toLowerCase().trim();
			filtered = filtered.filter(post => 
				post.jobLocation && post.jobLocation.toLowerCase().includes(term)
			);
		}

		if (roles.length > 0) {
			filtered = filtered.filter(post => 
				roles.some(role => post.jobTitle && post.jobTitle.toLowerCase().includes(role.toLowerCase()))
			);
		}

		setPosts(filtered);
	};

	const handleRoleChange = (role) => {
		setRoles((prev) =>
			prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
		);
	};

	const handleSearch = (e) => {
		e.preventDefault();
		applyFilters();
	};

	const handleFilter = (e) => {
		e.preventDefault();
		applyFilters();
	};

	const handleReset = () => {
		setRoles([]);
		setJobSearch('');
		setJobSearchLocation('');
		setPosts(allPosts);
	};

	return (
		<>
			<Navbar />
			<hr />
			<section id="jobs-search">
				<form onSubmit={handleSearch}>
					<div className="jobs-left">
						<div className="box">
							<label htmlFor="job-search" className="job-search"></label>
							<input
								type="text"
								name="jobSearch"
								className="job-search"
								id="job-search"
								placeholder="Search your job"
								value={jobSearch}
								onChange={(e) => setJobSearch(e.target.value)}
							/>
						</div>
						<div className="box">
							<label htmlFor="job-search-location" className="job-search"></label>
							<input
								type="text"
								name="jobSearchLocation"
								className="job-search"
								id="job-search-location"
								placeholder="Search in location"
								value={jobSearchLocation}
								onChange={(e) => setJobSearchLocation(e.target.value)}
							/>
						</div>
						<div className="box">
							<button className="btn bg-blue" type="submit" name="filterAction" value="apply">
								Search
							</button>
						</div>
					</div>
				</form>
				<div className="jobs-right box">
					<button className="btn bg-white">
						<i className="fas fa-plus"></i>Sort by
					</button>
				</div>
			</section>

			<section id="job-content">
				<form onSubmit={handleFilter}>
					<div className="content-left">
						<div className="category">
							<h2>Category</h2>
							{Object.entries(disabilityCounts).map(([category, count]) => (
								<div className="category-items" key={category}>
									<p>{category}</p>
									<p className="p1">{count}</p>
								</div>
							))}
							<div className="category-items">
								<button type="button" className="link-button h-blue" style={{background: 'none', border: 'none', padding: 0, color: 'inherit', cursor: 'pointer'}}>
									<h3 className="h-blue">View More</h3>
								</button>
							</div>
						</div>

						<div className="roles">
							<h2>Role</h2>
							{availableRoles.map((role, idx) => (
								<div className="role-items" key={role}>
									<input
										type="checkbox"
										name="roles[]"
										id={`role${idx + 1}`}
										value={role}
										checked={roles.includes(role)}
										onChange={() => handleRoleChange(role)}
									/>
									<label htmlFor={`role${idx + 1}`} className="p2">{role}</label>
									<br />
								</div>
							))}
							<div className="role-items">
								<button type="button" className="link-button h-blue" style={{background: 'none', border: 'none', padding: 0, color: 'inherit', cursor: 'pointer'}}>
									<h3 className="h-blue">View More</h3>
								</button>
							</div>
						</div>

						<div className="buttons">
							<button className="btn bg-blue" type="submit" name="filterAction" value="apply">
								Apply
							</button>
							<button
								className="btn bg-white"
								type="button"
								name="filterAction"
								value="reset"
								onClick={handleReset}
							>
								Reset
							</button>
						</div>
						{/* Hidden inputs to carry search terms from the top form */}
						<input type="hidden" name="jobSearch" value={jobSearch} />
						<input type="hidden" name="jobSearchLocation" value={jobSearchLocation} />
					</div>
				</form>

				{/* Job Cards Container */}
				<div className="jobs-list">
					{posts.map((post, idx) => (
						<div className="content-right" key={post._id || idx}>
							<div className="company">
								<div className="company-logo">
									<img src={post.companyLogo} alt="Company Logo" />
								</div>
								<div className="company-details">
									<h2>{post.jobTitle}</h2>
									<p>{post.companyName}</p>
									<div className="company-info">
										<div className="info-items">
											<i className="fas fa-rupee-sign"></i>
											<p>Rs. {post.jobSalary}</p>
										</div>
										<div className="info-items">
											<i className="fas fa-wheelchair"></i>
											<p>{post.disability}</p>
										</div>
										<div className="info-items">
											<i className="fas fa-map-marker-alt"></i>
											<p>{post.jobLocation}</p>
										</div>
									</div>
									<p>We are looking for the right person to join our design team who will support.</p>
									<div className="buttons">
										<button className="btn-static2 bg-lightblue h-blue p2">
											<i className="fas fa-redo"></i> {post.timeAgo || new Date(post.createdAt).toLocaleDateString()}
										</button>
									</div>
								</div>
								<div className="button">
									<Link to={post.customLink || `/job/${post._id}`}>
										<button className="btn bg-blue">View details</button>
									</Link>
								</div>
							</div>
						</div>
					))}
				</div>
			</section>
			<Footer />
		</>
	);
}

export default Jobs;
